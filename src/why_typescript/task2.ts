// ----Code--
function getAge(): number {
    return "Twenty Two";
}


// -------------Error-------
// Type 'string' is not assignable to type 'number'.

// --------Explanation-------

One branch returns a number, while another returns a string.
Since you declared that this function always returns a number, the string branch is invalid.