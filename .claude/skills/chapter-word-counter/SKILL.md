---
name: chapter-word-counter
description: Check chapter word counts against target lengths (with ±200 word tolerance), and help expand chapters that are too short or trim chapters that are too long. Use when users ask to check chapter length, verify word count, expand short chapters, or ensure chapters meet length requirements.
---

# Chapter Word Counter

This skill helps ensure chapters meet their target word count with a ±200 word tolerance range.

## Core Workflow

When a user asks to check a chapter's length or work on chapter content:

1. **Identify the chapter and target length**
   - If the chapter text is in the conversation, use it directly
   - If the chapter is in a file, read the file
   - If no target length is specified, ask the user for their target word count

2. **Analyze the chapter**
   - Save the chapter text to a temporary file
   - Run the analysis script: `python scripts/analyze_chapter.py <chapter_file> <target_length>`
   - The script will return the word count, target range, and status

3. **Take action based on status**

   **If status is "good"**: Inform the user the chapter is within the acceptable range and provide the word count.

   **If status is "too_short"**: 
   - Tell the user how many words short the chapter is
   - Create a plan to expand the chapter by identifying areas that could be developed further (e.g., adding sensory details, expanding dialogue, deepening character thoughts, adding subplots, elaborating on scenes)
   - Ask the user if they'd like you to rewrite the chapter with the expansions, or if they prefer specific guidance on what to expand

   **If status is "too_long"**:
   - Tell the user how many words over the target the chapter is
   - Create a plan to trim the chapter by identifying areas that could be condensed (e.g., removing redundant descriptions, tightening dialogue, cutting less essential scenes)
   - Ask the user if they'd like you to rewrite the chapter with the cuts, or if they prefer specific guidance on what to trim

## Expansion Strategies

When expanding a chapter that's too short, consider:
- **Scene extension**: Add more sensory details, setting descriptions, or action beats
- **Dialogue depth**: Expand conversations with subtext, reactions, and character voice
- **Internal monologue**: Deepen character thoughts, emotions, and motivations
- **Subplot threads**: Weave in additional story elements or foreshadowing
- **Pacing adjustments**: Add transition scenes or moments of reflection
- **Character interactions**: Include more character dynamics and relationships

## Trimming Strategies

When trimming a chapter that's too long, consider:
- **Redundancy removal**: Cut repeated information or descriptions
- **Dialogue tightening**: Make conversations more concise while keeping voice
- **Scene consolidation**: Merge similar scenes or remove less essential ones
- **Description pruning**: Keep only the most vivid and necessary details
- **Pacing acceleration**: Remove slower transitional moments if not essential

## Example Usage

User: "Can you check if my chapter is long enough? Target is 3000 words."

1. Save the chapter text to a file
2. Run: `python scripts/analyze_chapter.py chapter.txt 3000`
3. Based on the result (e.g., 2650 words, 150 words short):
   - Inform the user: "Your chapter is 2,650 words, which is 150 words short of the acceptable range (2,800-3,200 words)."
   - Create an expansion plan: "I can expand this by: adding more sensory details in the opening scene, deepening the dialogue in the confrontation, and expanding the protagonist's internal thoughts during the decision moment."
   - Ask: "Would you like me to rewrite the chapter with these expansions?"

## Notes

- The ±200 word tolerance means a 3000-word target accepts 2800-3200 words
- Always provide specific, actionable suggestions when a chapter needs adjustment
- When rewriting, maintain the author's voice, style, and story integrity
- Focus on quality over quantity—expansions should enhance the story, not pad it
