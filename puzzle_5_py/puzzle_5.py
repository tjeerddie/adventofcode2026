import re
import sys
from itertools import product


def readFile():
    filename = sys.argv[1]   
    with open(filename) as f:
        return f.read().strip()


def oct(value: int) -> int:
    return int(format(value, "o"))


def bksp(value: int) -> int:
    s = str(value)
    return int(s[:-1]) if len(s) > 1 else 0


def append(digits: str):
    def _append(value: int) -> int:
        return int(str(value) + digits)
    return _append


def multiply(button: str):
    number = int(button[1:])
    def _multiply(value: int) -> int:
        return value * number
    return _multiply


def divide(button: str):
    number = int(button[1:])
    def _divide(value: int) -> int:
        return value // number
    return _divide


def replace(old: str, new: str):
    def _replace(value: int) -> int:
        return int(str(value).replace(old, new) or 0)
    return _replace

def match_function(button: str):
    match button:
        case "oct":
            return oct
        case "bksp":
            return bksp
        case _ if button.isdigit():
            return append(button)
        case _ if button.startswith("*"):
            return multiply(button)
        case _ if button.startswith("/"):
            return divide(button)
        case _ if "->" in button:
            old, new = button.split("->")
            return replace(old, new)
        case _:
            raise ValueError(f"Unknown button: [{button}]")

def parse_to_functions(data):
    return [match_function(button) for button in re.findall(r"\[([^\]]*)\]", data)]


def run(buttons, start: int = 0) -> int:
    value = start
    for func in buttons:
        value = func(value)
    return value


def do_combinations(buttons, moves: int = 3, start: int = 0) -> set[int]:
    return {run(combo, start) for combo in product(buttons, repeat=moves)}


def main():
    data = readFile()
    buttons = parse_to_functions(data)
    print("buttons", buttons)
    results = do_combinations(buttons)
    print("results", results)
    print("combined", sum(results))

main()