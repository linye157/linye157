# Lian Shun

M.S. & B.Eng. in Artificial Intelligence, School of Computer Science and Engineering, **Northeastern University (China)** · Class of 2027  
I build tool-using LLM agents and retrieval systems, with a focus on evaluation and reliability.

**Stack** · Python, PyTorch, FastAPI, Qdrant, MCP

**Projects** · [Deer-Scholar](https://github.com/linye157/PaperRAGonDeerFlow) for local paper Q&A with citations · [TimeMixer++ Agent](https://github.com/linye157/TimeMixerpp) for tool-driven time-series classification

**Selected open-source contributions**

- **Hermes Agent**
  - Fixed native Claude Bedrock authentication for profiles with bearer and IAM credentials in [#146559](https://github.com/NousResearch/hermes-agent/pull/146559). The maintainers cherry-picked the fix into [#162229](https://github.com/NousResearch/hermes-agent/pull/162229).
  - Fixed a gateway crash when a saved route lacked its origin in [#146708](https://github.com/NousResearch/hermes-agent/pull/146708). The fix and regression tests landed through [#147746](https://github.com/NousResearch/hermes-agent/pull/147746).
  - Reproduced tool calls leaking as plain text in [#74723](https://github.com/NousResearch/hermes-agent/pull/74723), cited by the merged community plugin registration [#148370](https://github.com/NousResearch/hermes-agent/pull/148370).
- **DeerFlow** · Prevented empty compaction captures from evicting searchable task history and added regression coverage for synchronous and asynchronous compaction [#8831](https://github.com/bytedance/deer-flow/pull/8831).
- **TruLens** · Fixed the default 0–3 CoT context relevance scorer dropping few-shot examples and added regression tests [#3120](https://github.com/truera/trulens/pull/3120).
- **Inspect AI** · Preserved execution modes and provider call IDs when replaying OpenAI Responses tool searches [#6837](https://github.com/UKGovernmentBEIS/inspect_ai/pull/6837) and validated effective cache expiry policies before evaluation while preserving configuration precedence and legacy log compatibility [#6848](https://github.com/UKGovernmentBEIS/inspect_ai/pull/6848).
- **gptme** · Closed Chat Completions responses when streams stop early [#5430](https://github.com/gptme/gptme/pull/5430) and counted only distinct files against the context scout limit [#5283](https://github.com/gptme/gptme/pull/5283).
- **MinerU** · Prevented digits on separate OCR lines from being concatenated in Basic table cells [#5807](https://github.com/opendatalab/MinerU/pull/5807).
- **PyTorch Lightning** · Aligned the W&B artifact download return type with nonzero ranks returning `None` [#22221](https://github.com/Lightning-AI/pytorch-lightning/pull/22221).

[All public pull requests](https://github.com/search?q=is%3Apr+author%3Alinye157&type=pullrequests)
