import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChatbotReply, getChatbotGreeting } from './chatbot.ts';

test('getChatbotGreeting returns welcome message and starter suggestions', () => {
  const greeting = getChatbotGreeting();
  assert.match(greeting.text, /Emirates Engineering Services/i);
  assert.ok(greeting.suggestions.length >= 4);
});

test('pool keyword routes to pool division quote action', () => {
  const reply = generateChatbotReply('Need an infinity pool with chiller and plant room');
  assert.match(reply.text, /Division 01/i);
  assert.equal(reply.action?.type, 'quote');
  if (reply.action?.type === 'quote') {
    assert.equal(reply.action.divisionId, 'pool');
  }
});

test('amc keyword explains illustrative packages and links to AMC page', () => {
  const reply = generateChatbotReply('Tell me about monthly AMC cleaning rates');
  assert.match(reply.text, /AED 499/);
  assert.equal(reply.action?.type, 'navigate');
  if (reply.action?.type === 'navigate') {
    assert.equal(reply.action.route, 'amc');
  }
});

test('civil and pavement keywords return respective division scopes', () => {
  const civilReply = generateChatbotReply('Do you do basement waterproofing and blockwork?');
  assert.match(civilReply.text, /Division 02/i);
  assert.equal(civilReply.action?.type, 'quote');
  if (civilReply.action?.type === 'quote') {
    assert.equal(civilReply.action.divisionId, 'civil');
  }

  const pavementReply = generateChatbotReply('Looking for interlocking paving and kerbstones');
  assert.match(pavementReply.text, /Division 03/i);
  assert.equal(pavementReply.action?.type, 'quote');
  if (pavementReply.action?.type === 'quote') {
    assert.equal(pavementReply.action.divisionId, 'pavement');
  }
});

test('calculator and empty queries are handled gracefully', () => {
  const calcReply = generateChatbotReply('How much does a pool cost?');
  assert.equal(calcReply.action?.type, 'navigate');
  if (calcReply.action?.type === 'navigate') {
    assert.equal(calcReply.action.route, 'calculators');
  }

  const emptyReply = generateChatbotReply('   ');
  assert.ok(emptyReply.text.length > 0);
  assert.ok(emptyReply.suggestions.length > 0);
});
