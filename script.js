 let name = "admin";
 let password = "Tajna sifra";

if  (name == "admin" && password == "Tajna sifra")
  {
      console.log("Vasi podaci su tacni");
  }
else
  {
      console.log("Vasi podaci nisu tacni");
  }

let userType = "moderator";

if (userType == "admin" || userType =="moderator")
  {
      console.log("Vi ste administrator");
  }
else
  {
     console.log("Vi ste obican clan");
  }

 let allowedTypes = ["admin", "moderator"];
 let ifCheck = allowedTypes.includes(userType);

 if (ifCheck == true)
  {
      console.log("Vi ste administrator")
  }
 else
  {
     console.log("Vi niste administrator");
  }

 let dayOfTheWeek = "nedelja";

 if(dayOfTheWeek == "subota" || dayOfTheWeek == "nedelja")
  {
      console.log("Weekend!");
  }
 else if (dayOfTheWeek == "petak")
  {
      console.log("Weekend is coming");
  }
 else
  {
      console.log("Work work");
  }

 switch (dayOfTheWeek)
  {
          case "subota":
          case "nedelja":
              console.log("Weekend");
              break;


      case "petak":
         console.log("2 Weekend is coming");
         break;

      default:
          console.log("Work work");
          break;
  }