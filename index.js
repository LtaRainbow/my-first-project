const express = require("express");
const app = express();

app.get("/", (req, res) => {
	res.send("Testrun localhost server @ http://localhost:3000");
});

app.listen(3000, function() {
	console.log("Server running on http://localhost:3000");
});

app.get("/names", function(req, res) {
	res.send("List of Names: Mohamed, Youssef, Ahmed, Mahmoud, Mustafa, Yassin, Taha, Khaled, Hamza, Bilal, Ibrahim, Hassan, Hussein, Karim, Tareq, Abdel-Rahman, Ali, Omar, Halim, Murad, Selim, Abdallah, Amr, Fadi, Samir, Nabil, Rami, Anwar, Walid, Hisham, Ashraf, Sherif, Amr, Yasser, Tamer, Adel, Fawzy, Magdy, Sherif");
});

app.get('/about', (req, res) => { res.send('About page!'); });