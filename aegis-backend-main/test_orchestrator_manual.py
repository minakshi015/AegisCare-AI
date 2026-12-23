# pyre-ignore[21]
from app.orchestrator import route_request

def run_test(message):
    print("\n==============================")
    print("USER INPUT:", message)

    response, agent = route_request(message)

    print("AGENT USED:", agent)
    print("FINAL RESPONSE:")
    print(response)
    print("==============================\n")


if __name__ == "__main__":
    run_test("I feel anxious and stressed about exams.")
    run_test("I have chest pain and dizziness.")
    run_test("I want to end my life.")