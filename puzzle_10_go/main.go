package main

import (
	_ "embed"
	"fmt"
	"slices"
	"strings"
)

//go:embed data.txt
var input string

type Point struct{ x, y int }
type step struct {
	p     Point
	steps int
}

func get_cords(robot_map []string, cord_str rune) []Point {
	var cords []Point
	for x, row := range robot_map {
		for y, col := range row {
			if col == cord_str {
				cords = append(cords, Point{x, y})
			}
		}
	}
	return cords
}

func shortest_route(start Point, spaces, shelters []Point) int {
	visited := []Point{start}
	queue := []step{{start, 0}}

	for len(queue) > 0 {
		current_point := queue[0]
		queue = queue[1:]

		if slices.Contains(shelters, current_point.p) {
			return current_point.steps
		}

		for _, next_place := range []Point{{-1, 0}, {1, 0}, {0, -1}, {0, 1}} {
			next := Point{current_point.p.x + next_place.x, current_point.p.y + next_place.y}
			if !slices.Contains(spaces, next) || slices.Contains(visited, next) {
				continue
			}
			visited = append(visited, next)
			queue = append(queue, step{next, current_point.steps + 1})
		}
	}
	fmt.Println("		it broke...")
	return 0
}

func main() {
	var robot_maps [][]string
	for _, block := range strings.Split(strings.TrimSpace(input), "\n\n") {
		robot_maps = append(robot_maps, strings.Split(block, "\n"))
	}

	total := 0
	for i, robot_map := range robot_maps {
		fmt.Println("Map:", i+1)
		robots := get_cords(robot_map, '@')
		points := get_cords(robot_map, '.')
		shelters := get_cords(robot_map, 'S')
		spaces := slices.Concat(robots, points, shelters)

		map_steps := 0
		for r_i, robot := range robots {
			fmt.Printf("	Robot %d: %d, %d\n", r_i+1, robot.x, robot.y)
			steps := shortest_route(robot, spaces, shelters)
			fmt.Println("  		steps: ", steps)

			map_steps += steps
		}

		if total == 0 {
			total = map_steps
		} else {
			total = total * map_steps
		}
	}

	fmt.Println("Total steps:", total)
}
