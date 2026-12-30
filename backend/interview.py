def generate_question(role):
    questions = {
        "Python Developer": "What are the main features of Python?",
        "Data Scientist": "What is the difference between AI and ML?",
        "Web Developer": "What is HTML?"
    }

    return questions.get(role, "Tell me about yourself.")
