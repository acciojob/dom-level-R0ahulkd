//your JS code here. If required.
let elem = document.getElementById("level");
let level = 1;

if (!elem) {
    return -1;
}

while (elem !== document.documentElement) {
	elem = elem.parentElement;
	level++;
}

alert("The level of the element is: " + level);