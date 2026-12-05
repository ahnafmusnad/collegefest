import { isSupabaseConfigured, supabase } from './supabase';
import { readMyQuestions } from './qna';

const OPT_IN_KEY = 'cdcc_qna_push_opted_in';
const publicKey = import.meta.env.VITE_QNA_VAPID_PUBLIC_KEY?.trim();
export const qnaPushConfigured = Boolean(publicKey && isSupabaseConfigured);
export const qnaPushSupported = () => typeof window !== 'undefined' && window.isSecureContext &&
  'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;

const decodeKey = (key: string): Uint8Array<ArrayBuffer> => {
  const decoded = atob((key + '='.repeat((4 - key.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/'));
  const result = new Uint8Array(new ArrayBuffer(decoded.length));
  for (let i = 0; i < decoded.length; i++) result[i] = decoded.charCodeAt(i);
  return result;
};

/** Must be called from a user gesture when permission is not yet granted. */
export async function enableAnswerPush(questionId?: string): Promise<number> {
  if (!qnaPushConfigured || !publicKey || !supabase) throw new Error('Browser notifications are not configured yet.');
  if (!qnaPushSupported()) throw new Error('This browser does not support push notifications here. On iPhone, add the site to your Home Screen first.');
  const questions = readMyQuestions().filter(q => q.privateToken && (!questionId || q.id === questionId));
  if (!questions.length) throw new Error('No supported questions on this device. Questions sent before private replies were set up cannot use notifications.');
  const permission = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
  if (permission !== 'granted') throw new Error('Notification permission was not granted. You can change it in your browser settings.');
  const registration = await navigator.serviceWorker.register('/qna-push-sw.js');
  let subscription = await registration.pushManager.getSubscription();
  if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: decodeKey(publicKey) });
  const data = subscription.toJSON();
  if (!data.endpoint || !data.keys?.p256dh || !data.keys?.auth) throw new Error('The browser could not create a push subscription.');
  let saved = 0;
  for (const q of questions) {
    const { error } = await supabase.rpc('qna_subscribe_push', {
      question_id: q.id, access_token: q.privateToken, push_endpoint: data.endpoint,
      push_p256dh: data.keys.p256dh, push_auth: data.keys.auth,
    });
    if (error) throw new Error(`Could not save notification settings: ${error.message}`);
    saved++;
  }
  try { localStorage.setItem(OPT_IN_KEY, 'yes'); } catch { /* subscription still works for these questions */ }
  return saved;
}

/** Call after a new submission only if the visitor explicitly opted in before. */
export async function syncAnswerPush(): Promise<void> {
  if (qnaPushConfigured && qnaPushSupported() && Notification.permission === 'granted' && localStorage.getItem(OPT_IN_KEY) === 'yes') await enableAnswerPush();
}

/** Remove this device's push registration before a question is forgotten. */
export async function unsubscribeQuestionPush(id: string): Promise<void> {
  const question = readMyQuestions().find(q => q.id === id);
  if (!question?.privateToken || !supabase || !qnaPushSupported()) return;
  const registration = await navigator.serviceWorker.getRegistration('/qna-push-sw.js');
  const subscription = await registration?.pushManager.getSubscription();
  if (!subscription) return;
  const { error } = await supabase.rpc('qna_unsubscribe_push', {
    question_id: id, access_token: question.privateToken, push_endpoint: subscription.endpoint,
  });
  if (error) throw error;
}
