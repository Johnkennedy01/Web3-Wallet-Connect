const connectButton = document.getElementById("connectButton");
    const addressText = document.getElementById("address");

    connectButton.addEventListener("click", async () => {
        if (typeof window.ethereum !== "undefined") {
            try {
              const accounts = await ethereum.request({ method: "eth_requestAccounts" });
              const walletaddress = accounts[0];
              addressText.innerHTML = "Connected: " +walletaddress;
            } catch (error) {
              addressText.innerHTML = "Error connecting wallet!";
            } 
        } else {
          alert("MetaMask not found! Install it from metamask.io");
        }
      });