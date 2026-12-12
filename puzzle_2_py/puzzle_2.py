import sys

checkpoints = "roygbv"

def readFile():
    filename = sys.argv[1]   
    with open(filename) as f:
        return f.read().strip()


def calc_distance(program):
    the_entire_route_checkpoints = checkpoints * (len(program) + 1)
        
    distance = 0
    for c in program:
        rest = the_entire_route_checkpoints[distance + 1:]
        distance += rest.index(c) + 1
    return distance

def sort_program(program):
    should_sort = sys.argv[2] == "Y" if len(sys.argv) == 3 else False
    if not should_sort:
        return program

    order = checkpoints[0] + checkpoints[1:][::-1]
    sorted_program = "".join(sorted(program, key=order.index))
    return sorted_program

def main():
    program = readFile()
    sorted_program = sort_program(program)
    distance = calc_distance(sorted_program)
    print(distance)

main()