from server.src.repositories.onboarding_repository import save_onboarding

def create_onboarding(data):
    data["neurodivergences"] = ";".join([s.strip() for s in data["neurodivergences"].split(";")])
    return save_onboarding(data)