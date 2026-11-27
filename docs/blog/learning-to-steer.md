---
title: Learning to Steer
date: 2026-11-27
draft: false
---

# Learning to Steer

We had an all-hands meeting a while ago, and our Product Manager talked about something I think all software engineers have been dreading for a long time now. Something we knew was true, but hearing it out loud from leadership made the dread real. 'The role of the software engineer is changing'. And for those of us that spent years in university and in front of the screen learning the nuances of certain programming languages and technologies, this may bring some disappointment.

In brief, I've observed that we're moving away from a way of work where we're measured on the number of tickets we close and only owning part of code that we build, to the role of what some call Product Engineer,[^product-engineer] where we solve customer problems end-to-end and measured on the outcome of features in production and their results. Most, if not all the code we produce and push will be written by LLMs.

Here are a few things I have found to be obvious while working with LLMs:

1. The model can't know what you know

This is precisely why planning first is imperative. Define scope and requirements. Break down the problem into its smallest components. Gather targeted context, don't bloat (context is king). Generate code in small increments. These are things we did anyway when code was written by hand. So the job primarily becomes getting what's in my head into the model's context, and that leads onto my next point.

2. LLMs reward expertise.

Domain knowledge makes one better at using LLMs.[^expertise] Even better; having good theory of your codebase[^naur] makes you work more efficiently, because you can get more value out of an LLM by steering it hard in the direction you want. Without domain knowledge, one can at least get something. I've found that most engineers have to do a mix of both, since we have good domain knowledge in some areas, but not in others.

3. Aligning LLMs is impossible in principle, but only just difficult for software engineering.

Goedecke has a very fascinating write-up of this.[^goedecke] He goes in depth about how it is impossible, in practice, to understand why LLMs do what they do. How do you get a full understanding of their motives? How do you get a full understanding of a person's mind, in order to reassure yourself that they would act in a way you wanted. You can't.

He then talks about how tracing the causal chain beyond motives can only be done mechanistically,[^mechanistic] which requires eliciting certain behaviours in LLMs to observe how they would respond. Of course, this means that harmful action is something we are not going to see until it happens, and there are an infinite number of untracked failure modes. We just can't 'understand' LLMs well enough to predict a safe outcome every time.

But I digress. At least wrt. code, we don't need to understand the model's motives because we can check outputs. Running it. Reviewing it. Testing it.

So, how do I make sure the LLM is aligned with the codebase, how I work, and how do I make sure I leverage my expertise where I have good domain knowledge and also leverage the expertise of the LLM in domains I don't? How do I make sure I keep context fresh within and between sessions?

Here's what I've come up with while using Claude Code:

A perfect prompt doesn't exist. The model will always default to a generic, sometimes unconventional solution. My instruction files[^instruction-files] specify what to look out for: established patterns, project facts and user preferences before suggesting a change/update. They also specify what to save and what not to save in persistent memory to minimise drift and bloat. General practices I want the model to follow and engineering decision-making principles such as what to think about before recommending a solution are also placed here.

Having a precise persistent memory protocol has been key. Mine specifies:
1. Where and when to check memory files, as well as when, during the lifespan of a session, to update it.
2. The structure of the contents of the memory files so they can easily be loaded into context.
3. Types of memory to maintain i.e project goals/decisions, references to external systems/resources, as well as feedback(confirmed approaches and corrections).

This list clearly isn't exhaustive, but gives a good overview. Along with some smart context hygiene and safe command permissions/settings, these have been quite effective so far when working on software products in teams, while still getting to learn how to produce reliable software. In future, I would like to try some more complex setups with multiple subagents, configed for certain parts of a task. I am of the opinion, however, that this is overkill for me and most software engineers, at least for now.

[^product-engineer]: As Atlassian puts it, "A Product Engineer doesn't just write code; they solve customer problems." From "[AI turns software engineers into product engineers](https://www.atlassian.com/blog/jira/how-ai-turns-software-engineers-into-product-engineers)" (Atlassian, January 2026).

[^expertise]: Sean Goedecke makes this argument in "[LLMs reward expertise](https://seangoedecke.com/llms-reward-expertise)" (July 2026): "The most important skill in prompting is expertise in the domain you're prompting for." His main example is Terence Tao's [conversation with ChatGPT](https://chatgpt.com/share/6a5fdc7a-d6f8-83e8-bbea-8deb42cfed56) about the recently-discovered counterexample to the Jacobian Conjecture. Tao's messages are short and to the point, and "by signalling expertise, Tao shunts the model into 'talking-to-mathematicians' mode, not 'explaining-to-amateurs' mode." He asks specific questions like "does X work here?" and almost never takes the model's advice about where to go next.

[^naur]: The idea that a program is really a *theory* held in its developers' heads, with the code only a partial record of it, comes from Peter Naur's 1985 essay "Programming as Theory Building".

[^goedecke]: Sean Goedecke, "[Reliably aligning LLMs is impossible in principle](https://www.seangoedecke.com/alignment-is-impossible/)" (November 2026).

[^mechanistic]: This is the field of mechanistic interpretability: trying to work out what a model is doing by examining its internals, not just its outputs.

[^instruction-files]: In Claude Code these are `CLAUDE.md` files, which Anthropic describes as "instructions you write to give Claude persistent context." See "[How Claude remembers your project](https://code.claude.com/docs/en/memory)" in the Claude Code docs.
