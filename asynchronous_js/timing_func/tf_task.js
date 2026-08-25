function ordering(name, food, takeaway) {

    console.log("🍽️ Welcome to Restaurant");
    console.log("Customer:", name);

    let time = 5;

    let timer = setInterval(() => {

        console.log(`⏳ Preparing ${food}... ${time} seconds`);

        time--;

        if (time < 0) {
            clearInterval(timer);

            console.log("✅ Your biriyani is ready!");

            setTimeout(() => {
                takeaway();
            }, 1000);
        }

    }, 1000);
}

function takeaway() {
    console.log("📦 Your parcel is ready!");
}

ordering("Zayan", "Veg Biriyani", takeaway);