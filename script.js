const count = document.getElementById("count");
    const incBtn = document.getElementById("inc");

    let counter = localStorage.getItem("myCounter");

    if (counter === null) {
      counter = 0;
    } else {
      counter = parseInt(counter);
    }

    count.innerText = counter;

    incBtn.addEventListener("click", function () {
      counter++;
      count.innerText = counter;

     
      localStorage.setItem("myCounter", counter);
    });