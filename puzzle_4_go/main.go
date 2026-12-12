package main

import (
	_ "embed"
	"fmt"
	"strings"
)

//go:embed data.txt
var input string

func is_single_instruction(instruction string) bool {
	rest := strings.ReplaceAll(instruction, "?", "")
	for i := range rest {
		if rest[i] != rest[0] {
			return false
		}
	}
	return true
}

func split_instructions(allInstructions []string) ([]string, []string) {
	instructions := []string{}
	single_instructions := []string{}

	for _, instruction := range allInstructions {
		if is_single_instruction(instruction) {
			single_instructions = append(single_instructions, instruction)
		} else {
			instructions = append(instructions, instruction)
		}
	}

	return instructions, single_instructions
}

func try_length(pattern string, size int) (string, bool) {
	piece := []byte(strings.Repeat("?", size))

	for i := 0; i < len(pattern); i++ {
		char := pattern[i]
		if char != '?' {
			spot := i % size
			if piece[spot] == '?' {
				piece[spot] = char
			} else if piece[spot] != char {
				return "", false
			}
		}
	}
	return string(piece), true
}

func shortest_instruction(pattern string) int {
	for size := 2; size <= len(pattern); size++ {
		if piece, ok := try_length(pattern, size); ok {
			return len(piece)
		}
	}
	return len(pattern)
}

func count_instructions(instructions []string) int {
	instruction_count := 0

	for _, instruction := range instructions {
		instruction_count += shortest_instruction(instruction)
	}

	return instruction_count
}

func useless_v1_main(lines []string) {
	fmt.Println("instructions: ", len(lines))

	instructions, single_instructions := split_instructions(lines)

	fmt.Println()
	fmt.Println("single instructions: ", len(single_instructions))
	fmt.Println("longer instructions: ", len(instructions))

	single_instruction_count := len(single_instructions)
	longer_instructions_count := count_instructions(instructions)
	instruction_count := single_instruction_count + longer_instructions_count

	fmt.Println()
	fmt.Println("single_instruction_count: ", single_instruction_count)
	fmt.Println("longer_instructions_count: ", longer_instructions_count)
	fmt.Println("instruction_count: ", instruction_count)
}

func main() {
	lines := strings.Split(strings.TrimRight(input, "\n"), "\n")
	useless_v1_main(lines)

	instruction := strings.Join(lines, "")
	fmt.Println("entire instruction", count_instructions([]string{instruction}))
}
