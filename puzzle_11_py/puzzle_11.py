import re
import sys
from itertools import product


def readFile():
    with open("data.txt") as f:
        return f.read().strip().splitlines()


def run(buttons, start: int = 0) -> int:
    value = start
    for func in buttons:
        value = func(value)
    return value


def do_combinations(buttons, moves: int = 3, start: int = 0) -> set[int]:
    return {run(combo, start) for combo in product(buttons, repeat=buttons)}

def accumilate(lines, acc):
    for line in lines:
        _, expression = line.split("=")
        if " if " in expression:
            expression += " else acc"
        acc = eval(expression)
    return acc

def deaccumilate(lines, acc):
    for line in reversed(lines):
        _, expression = line.split("=")
        expression = expression.replace(" + ", " - ") if "+" in expression else expression.replace(" - ", " + ")
        expression = expression.replace(" > ", " < ") if "+" in expression else expression.replace(" < ", " > ")
        if " if " in expression:
            expression += " else acc"
        acc = eval(expression)
    return acc

def answer_1(lines, acc):
    answer = accumilate(lines, acc)
    print("first answer", answer)
    return answer

def answer_2(lines, acc):
    pass

def main():
    lines = readFile()
    print(lines)
    acc = int(sys.argv[1])
    answer = answer_1(lines, acc)

    answer_2(lines, answer)
main()