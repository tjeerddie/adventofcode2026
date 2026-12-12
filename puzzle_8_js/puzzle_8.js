const get_password = (seed, p_start, p_length) => {
  const start = p_start;
  const end = start + p_length;
  let full_str = seed;

  for (let size = 1; full_str.length < end; size++) {
    const chunk = full_str.slice(size - 1, size - 1 + size);
    full_str += [...chunk].reverse().join('');
  }

  return full_str.slice(start-1, end-1);
}

const seed = "mvgwqphb";
const password_start = 100000000001350;
const password_length = 16;

console.log(get_password(seed, password_start, password_length))
