let name= "aruna";
let food= " biriyani";

    console.log(" Welcome to Restaurant🤘🤘");
    console.log("Customer:", name);

    let time = 4;

    let timer = setInterval(() => {
        console.log(` Preparing ${food}... ${time} seconds 🕑⌛`);
        time--;
        if (time < 0){
            clearInterval(timer);
            console.log(" Your biriyani is ready!🍨🍗🍨✔️");
            setTimeout(() => {
                takeaway();
            }, 1000);
        }
    }, 1000);
function takeaway() {
    console.log("📦 Your parcel is ready! u can takeaway 🚗");
}
