def validate_onboarding(data: dict):
    errors = []

    if "name" not in data or not isinstance(data["name"], str) or not data["name"].strip():
        errors.append("Campo 'name' é obrigatório e deve ser string não vazia.")

    if "age" not in data or not isinstance(data["age"], int) or data["age"] <= 0:
        errors.append("Campo 'age' é obrigatório e deve ser inteiro positivo.")

    if "neurodivergences" not in data or not isinstance(data["neurodivergences"], str):
        errors.append("Campo 'neurodivergences' é obrigatório e deve ser string.")

    if "learning_style" not in data or not isinstance(data["learning_style"], str):
        errors.append("Campo 'learning_style' é obrigatório e deve ser string.")

    return errors