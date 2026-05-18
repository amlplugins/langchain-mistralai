/**
 * @amlplugins/langchain-mistralai
 *
 * Thin namespaced re-export of the native @langchain/mistralai SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * LangChain Mistral AI provider — ChatMistralAI with Large/Codestral/Pixtral and MistralAIEmbeddings.
 */

import * as _sdk from "@langchain/mistralai";
export * from "@langchain/mistralai";
export { _sdk as sdk };
export default _sdk;

import * as _secondary from "@langchain/core";
export * as secondary from "@langchain/core";
export { _secondary };
