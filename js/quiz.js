let TIME_STARTED = null;
let TIMER = null;

function handle_submit(event)
{
	clearTimeout(TIMER);

	if (event !== null)
		event.preventDefault();

	function q1_score()
	{
		return (document.getElementById("q1").value === "404") ? 1.0 : 0.0;
	}

	function q2_score()
	{
		return (document.getElementById("q2").value === "ASCII") ? 1.0 : 0.0;
	}

	function q3_score()
	{
		return ((document.getElementById("q3-o1").checked === true)) ? 1.0 : 0.0;
	}

	function q4_score()
	{
		return (document.getElementById("q4-o3").checked === true) ? 1.0 : 0.0;
	}

	function q5_score()
	{
		return (document.getElementById("q5-o3").checked === true) ? 1.0 : 0.0;
	}

	function q6_score()
	{
		let i = 0.0;

		if (document.getElementById("q6-o1").checked === true) i += 0.25;
		if (document.getElementById("q6-o2").checked === true) i += 0.25;
		if (document.getElementById("q6-o3").checked === true) i += 0.25;
		if (document.getElementById("q6-o4").checked === false) i += 0.25;

		return i;
	}

	function chk()
	{
		let i = 0.0;

		i += q1_score();
		i += q2_score();
		i += q3_score();
		i += q4_score();
		i += q5_score();
		i += q6_score();

		return i;
	}

	let score = chk();

	let passed = ((score / 6.0) > 0.70);

	let finish = Date.now();

	document.getElementById("results").style = "";

	let p = document.getElementById("score");
	p.innerHTML = "You " + (passed ? "passed" : "failed") + " with a score of " + score + "/6 in " + ((finish - TIME_STARTED) / 1000) + " seconds.";

	document.getElementById("q1-res").innerHTML = "<span style=\"color:red;\">Question 1</span>: The correct answer was <strong>404</strong>. You received <strong>" + q1_score() + "</strong> points.";
	document.getElementById("q2-res").innerHTML = "<span style=\"color:red;\">Question 2</span>: The correct answer was <strong>ASCII</strong>. You received <strong>" + q2_score() + "</strong> points.";
	document.getElementById("q3-res").innerHTML = "<span style=\"color:red;\">Question 3</span>: The correct answer was <strong>A</strong>. You received <strong>" + q3_score() + "</strong> points.";
	document.getElementById("q4-res").innerHTML = "<span style=\"color:red;\">Question 4</span>: The correct answer was <strong>C</strong>. You received <strong>" + q4_score() + "</strong> points.";
	document.getElementById("q5-res").innerHTML = "<span style=\"color:red;\">Question 5</span>: The correct answer was <strong>C</strong>. You received <strong>" + q5_score() + "</strong> points.";
	document.getElementById("q6-res").innerHTML = "<span style=\"color:red;\">Question 6</span>: The correct answer was <strong>Headers, HTTP Version, and Method</strong>. You received <strong>" + q6_score() + "</strong> points.";
}

function reset()
{
	document.getElementById("results").style = "display: none;";

	/* Initialize the counter, and auto-submit when the timer runs out */
	TIME_STARTED = Date.now();

	TIMER = setTimeout(function() {
		handle_submit(null);
	}, 1000 * 60 * 10);
}

window.onload = function() {
	/* initialize */
	reset();
}
