def is_palindrome(text: str) -> bool:
	cleaned = "".join(ch.lower() for ch in text if ch.isalnum())
	return cleaned == cleaned[::-1]


if __name__ == "__main__":
	sample = "A man, a plan, a canal: Panama"
	print(is_palindrome(sample))


