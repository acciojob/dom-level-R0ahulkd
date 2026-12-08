//your JS code here. If required.
let element = document.getElementById(level);
let level = 1;

if (!element) {
    return -1;
}

while (element !== document.documentElement) {
	element = element.parentElement;
	level++;
}

alert("The level of the element is: ", level);