#!/usr/bin/env python3
"""
Analyze chapter word count and provide recommendations.
"""
import sys
import re

def count_words(text):
    """Count words in text, excluding excessive whitespace."""
    # Remove multiple spaces and newlines
    cleaned = re.sub(r'\s+', ' ', text.strip())
    # Split on whitespace and count non-empty strings
    words = [w for w in cleaned.split() if w]
    return len(words)

def analyze_chapter(chapter_text, target_length):
    """
    Analyze chapter length against target and provide recommendations.
    
    Args:
        chapter_text: The chapter content as a string
        target_length: Target word count for the chapter
        
    Returns:
        dict with 'word_count', 'status', 'difference', and 'recommendation'
    """
    word_count = count_words(chapter_text)
    tolerance = 200
    lower_bound = target_length - tolerance
    upper_bound = target_length + tolerance
    
    result = {
        'word_count': word_count,
        'target': target_length,
        'lower_bound': lower_bound,
        'upper_bound': upper_bound,
    }
    
    if lower_bound <= word_count <= upper_bound:
        result['status'] = 'good'
        result['difference'] = 0
        result['recommendation'] = f"Chapter length is good! ({word_count} words, target: {target_length} ± 200)"
    elif word_count < lower_bound:
        result['status'] = 'too_short'
        result['difference'] = lower_bound - word_count
        result['recommendation'] = f"Chapter is {result['difference']} words too short. Needs expansion to reach {lower_bound}+ words."
    else:  # word_count > upper_bound
        result['status'] = 'too_long'
        result['difference'] = word_count - upper_bound
        result['recommendation'] = f"Chapter is {result['difference']} words too long. Consider trimming to stay under {upper_bound} words."
    
    return result

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print("Usage: python analyze_chapter.py <chapter_file> <target_length>")
        print("Example: python analyze_chapter.py chapter.txt 2000")
        sys.exit(1)
    
    chapter_file = sys.argv[1]
    target_length = int(sys.argv[2])
    
    try:
        with open(chapter_file, 'r', encoding='utf-8') as f:
            chapter_text = f.read()
    except FileNotFoundError:
        print(f"Error: File '{chapter_file}' not found")
        sys.exit(1)
    
    result = analyze_chapter(chapter_text, target_length)
    
    print(f"Word Count: {result['word_count']}")
    print(f"Target Range: {result['lower_bound']} - {result['upper_bound']} words")
    print(f"Status: {result['status'].upper()}")
    print(f"\n{result['recommendation']}")
