fn count_squares(hashes: &[Vec<usize>]) -> usize {
    let mut squares_found = 0;
    for (r_i, row) in hashes.iter().enumerate() {
        for (left_i, &left_col) in row.iter().enumerate() {
            for &right_col in &row[left_i + 1..] {
                let hash_space: usize = right_col - left_col;
                let bottom_row_number = r_i + hash_space;

                if bottom_row_number < hashes.len() {
                    let bottom_row = &hashes[bottom_row_number];
                    if bottom_row.contains(&left_col) && bottom_row.contains(&right_col) {
                        squares_found += 1;
                        println!(
                            "Found a square: row {}, left {}, right {}, bottom_row {}, space {}",
                            r_i, left_col, right_col, bottom_row_number, hash_space
                        );
                    }
                }
            }
        }
    }
    squares_found
}

fn count_squares_v2(points: &[(isize, isize)]) -> usize {
    let mut squares_found = 0;
    for &(top_row, left_corner) in points {
        let same_row: Vec<&(isize, isize)> = points.iter().filter(
            |&&(row, right_corner)| row == top_row && right_corner > left_corner
        ).collect();
        for &(_, right_corner) in same_row {
            let hash_space = right_corner - left_corner;
            let bottom_row = top_row + hash_space;
            if points.contains(&(bottom_row, left_corner)) && points.contains(&(bottom_row, right_corner)) {
                squares_found += 1;
                println!(
                    "Found a square: left {}, right {}, top row {}, bottom_row {}, space {}",
                    left_corner, right_corner, top_row, bottom_row, hash_space
                );
            }
        }
    }
    squares_found
}

fn main() {
    let input = include_str!("data.txt");
    let lines: Vec<&str> = input.lines().collect();

    let hashes: Vec<Vec<usize>> = lines.iter().map(
        |line| { line.chars().enumerate().filter(|(_, ch)| ch == &'#').map(|(i, _)| i).collect() }
    ).collect();

    let points: Vec<(isize, isize)> = hashes.iter().enumerate().flat_map(
        |(r, row)| row.iter().map(move |&c| (r as isize, c as isize))
    ).collect();

    let squares_found = count_squares(&hashes);
    let squares_found_v2 = count_squares_v2(&points);
    println!("Total straight squares found: {}", squares_found);
    println!("Total straight squares found v2: {}", squares_found_v2);
    println!("Total squares found: {}", squares_found_v2 + tilted_squares_found);
}