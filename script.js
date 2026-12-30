//get request 
async function getMessage(){
   try {
    const response = await fetch("/api/message");
    const data = await response.json();
    document.getElementById("serverMessage").innerText = data.message;

   } catch (error){
     console.error(error);
   }

}

//post request
async function sendData(){
  const name = document.getElementById("username").value;
  if(!name.trim()){
   alert("Please enter your name");
   return;
  }
try {
    const response = await fetch("/api/user",{
         method: "POST",
         headers:{
            "Content-Type": "application/json"
         },
         body: JSON.stringify({name: name})
      });
    const data = await response.json();
    document.getElementById("result").innerText = data.message;
  }catch(error){console.error(error);
  }
}
