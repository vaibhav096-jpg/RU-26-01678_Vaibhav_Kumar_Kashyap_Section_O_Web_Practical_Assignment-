
fetch("data.json")
    .then(response => response.json())

    .then(data => {

        
        document.getElementById("name").innerHTML =
            data.name;

        
        document.getElementById("aboutText").innerHTML =
            data.about;

        
        let education = document.getElementById("educationList");

        data.education.forEach(function(item) {
            let li = document.createElement("li");
            li.textContent = item;
            education.appendChild(li);
        });

        
        let skills = document.getElementById("skillsList");

        data.skills.forEach(function(item) {
            let li = document.createElement("li");
            li.textContent = item;
            skills.appendChild(li);
        });

        
        document.getElementById("email").textContent =
            "Email: " + data.contact.email;

        document.getElementById("phone").textContent =
            "Phone: " + data.contact.phone;

        document.getElementById("location").textContent =
            "Location: " + data.contact.location;

        // Footer
        document.getElementById("footerText").textContent =
            "Copyright © 2026 " + data.name;

    })

    .catch(error => {
        console.log("Error loading JSON:", error);
    });
