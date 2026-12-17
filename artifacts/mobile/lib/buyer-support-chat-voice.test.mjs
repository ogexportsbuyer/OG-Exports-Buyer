import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const appRoot = new URL('../', import.meta.url);

function source(path) {
  return readFileSync(new URL(path, appRoot), 'utf8');
}

test('buyer chat keeps voice playback but removes recording controls', () => {
  const experience = source('components/BuyerSupportChatExperience.tsx');
  const panel = source('components/BuyerSupportChatPanel.tsx');

  assert.doesNotMatch(experience, /useTranscribeBuyerVoiceMessage|useUpdateBuyerVoiceTranslationConsent|voiceTranslationEnabled|transcribeVoiceMessage/);
  assert.doesNotMatch(panel, /Translate voice to|Translate voice notes automatically|transcriptionStatus|buyer-chat-retry-transcription/);
  assert.doesNotMatch(experience, /useAudioRecorder|requestRecordingPermissionsAsync|launchCameraAsync/);
  assert.match(panel, /buyer-chat-attach/);
  assert.doesNotMatch(panel, /buyer-chat-record-video|buyer-chat-start-recording|buyer-chat-stop-recording/);
  assert.match(panel, /buyer-chat-play-sent-audio/);
  assert.match(panel, /buyer-chat-send/);
  assert.match(experience, /useUpdateBuyerSupportLanguage/);
  assert.match(panel, /Choose chat language/);
  assert.match(panel, /supportTextForSelectedLanguage/);
});

test('buyer support chat keeps the newest messages visible when the keyboard opens', () => {
  const messagesPage = source('app/account/messages.tsx');
  const panel = source('components/BuyerSupportChatPanel.tsx');

  assert.match(messagesPage, /mode === 'chat' \? <View style=\{\{ flex: 1 \}\}>[\s\S]*BuyerSupportChatExperience/);
  assert.match(messagesPage, /<KeyboardAvoidingView[\s\S]*?behavior="padding"/);
  assert.doesNotMatch(messagesPage, /enabled=\{!buyerMode\}/);
  assert.match(panel, /<KeyboardStickyView/);
  assert.match(panel, /data=\{messages\.slice\(\)\.reverse\(\)\}/);
  assert.match(panel, /inverted/);
  assert.match(panel, /maintainVisibleContentPosition/);
  assert.match(panel, /marginBottom:\s*keyboardHeight/);
  assert.doesNotMatch(panel, /<KeyboardAvoidingView/);
  assert.doesNotMatch(panel, /scrollToEnd/);
});

test('sending a message keeps the composer editable and preserves text typed during sending', () => {
  const experience = source('components/BuyerSupportChatExperience.tsx');
  const panel = source('components/BuyerSupportChatPanel.tsx');

  assert.doesNotMatch(panel, /editable=\{!sending\}/);
  assert.match(experience, /setDraft\(\(current\) => current\.trim\(\) === body \? '' : current\)/);
});
