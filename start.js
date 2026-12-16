

var gameType;
var quizType;
var exposeLevel;
var selary;
var currency;
var questsVar;
var playersInput = [];
var userName;
var startCode;
var fileName;


var gameTypeText = ["הדגמה - 180 שאלות נבחרות", "תרגול קצר", "תרגול ארוך", "טורניר - פרק טלוויזיוני (דרוש קוד הפעלה)","טורניר - כולל אנגלית (דרוש קוד הפעלה)"];

var gameStructure = ["פדיון - 12 ש' נבחרות, פ.השומה - 10ש', י.המס - 10ש'", "פדיון - 12 שאלות, פ.השומה - 20 ש', י.המס - 20 ש'", "פדיון - 24 שאלות, פ.השומה - 40 ש', י.המס - 40 ש'", "פדיון - 48 שאלות, פ.השומה - 40 ש', י.המס - 40 ש'","פדיון - 48 שאלות, פ.השומה - 40 ש', י.המס - 40 ש'"];


var quizTypeText = ["ארץ עיר - 3 שאלות אקראיות","ארץ עיר - 4 שאלות אקראיות","ארץ עיר - 5 שאלות אקראיות","ארץ עיר - 10 שאלות אקראיות","ארץ עיר - 20 שאלות אקראיות","ארץ עיר - 20 שאלות אקראיות (כולל אנגלית)","ידע כללי - 5 שאלות אקראיות","ידע כללי - 7 שאלות אקראיות","ידע כללי - 10 שאלות אקראיות","ידע כללי - 20 שאלות אקראיות"];

var exposeLevelText = ["ללא חשיפה", "אות ראשונה (ארץ עיר)", "אות אקראית", "דרגה 3", "דרגה 4", "דרגה 5", "דרגה 6", "דרגה 7"];
var selaryText = ["נקודה = 3", "נקודה = 5", "נקודה = 7", "נקודה = 10"];

var comment = "הערה: על המקלדת להיות במצב אנגלית - אותיות קטנות";

//main

currency = retRandomizeString(2);
questsVar = Math.floor(Math.random() * 999);
document.querySelector("#questsVar").value = questsVar;

handleChange();

//main


window.addEventListener('load', function() {
  window.scrollTo(0, 0);
});


function startGame()
{
  var gameNameStr;
  
  var myMessage = "שם המשתמש או קוד ההפעלה אינם נכונים.\n" + "לקבלת קוד הפעלה נא להתקשר לטלפון 054-6428283 .\n" + 'מחיר קוד הפעלה (לשימוש אישי בלבד): 50 ש"ח .\n';  

  if(quizType === '0')
  {
  	if(gameType * 1 > 2)
  	{
        
        	if(userName.length <= 5)
        	{
            		alert(myMessage);
            		return; 
        	}


  		if((checkStartCode1200(userName, startCode) === false) && (checkStartCode3000(userName, startCode) === false))
        	{
            		alert(myMessage);
      	    		return;
        	}


        	if(checkStartCode3000(userName, startCode) === true)
        	{
                	
                	fileName = './assets/Pkid_Hashuma.txt';                  //date 25/11/2026
                	gameNameStr = "אושרה הכניסה לפקיד השומה - גירסת הטורניר." + '\n' + "מיועד לשימוש כתשתית לפרק שעשועון טלוויזיוני." + '\n';
        	}
        	else
        	{
                	fileName = './assets/Pkid_Hashuma.txt';
                        gameNameStr = "אושרה הכניסה לפקיד השומה - גירסת הטורניר." + '\n' + "מיועד לשימוש כתשתית לפרק שעשועון טלוויזיוני." + '\n';
                	
        	}
         
  	}
  	else
  	{
     		fileName = './assets/Pkid_Hashuma.txt';
     		gameNameStr = "פקיד השומה - כניסה חופשית" + '\n';
  	}

   }
   else
   {
         if(quizType * 1 > 6)
         {
                fileName = './assets/Pkid_Hashuma.txt';
                gameNameStr = "שאלון ידע כללי - כניסה חופשית" + '\n';
         }
         else
         {
                fileName = './assets/Pkid_Hashuma.txt';
                gameNameStr = "שאלון ארץ עיר - כניסה חופשית" + '\n';
         }

   }
  
     
  localStorage.setItem('gameType', gameType);
  localStorage.setItem('quizType', quizType);
  localStorage.setItem('exposeLevel', exposeLevel); 
  localStorage.setItem('selary', selary); 
  localStorage.setItem('currency', currency);  
  localStorage.setItem('questsVar', questsVar);
  localStorage.setItem('fileName', fileName);
  
  localStorage.setItem('player1', playersInput[0]);
  localStorage.setItem('player2', playersInput[1]);
  localStorage.setItem('player3', playersInput[2]);
  localStorage.setItem('player4', playersInput[3]);

  window.location.href = 'stage1.html';


  var annonce = gameNameStr + '\n' + 'נא לעבור במקלדת למצב ENG , מקש Caps Lock כבוי.';
  alert(annonce);  

  
  window.open("./stage1.html","_self"); 


}



function handleChange()
{
   
   var selectedElement = document.getElementById("gameTypeSel");
   gameType = selectedElement.value;
   console.log("Your game: " + gameType);

   var selectedElement = document.getElementById("quizTypeSel");
   quizType = selectedElement.value;
   console.log("Your quiz: " + quizType);

   selectedElement = document.getElementById("exposeLevelSel");
   exposeLevel = selectedElement.value;
   console.log("Your expose: " + exposeLevel);

   selectedElement = document.getElementById("selarySel");
   selary = selectedElement.value;
   console.log("Your selary: " + selary);


   selectedElement = document.getElementById("questsVar");
   questsVar = selectedElement.value;

   if(questsVar.length > 3)
      questsVar = 0;

   if(questsVar * 1 < 0)
      questsVar = 0;

   console.log("You QuestsVar: " + questsVar);


   selectedElement = document.getElementById("player1");
   playersInput[0] = selectedElement.value;
   console.log("player A: " + player1);
 
   selectedElement = document.getElementById("player2");
   playersInput[1] = selectedElement.value;
   console.log("player B: " + player2);

   selectedElement = document.getElementById("player3");
   playersInput[2] = selectedElement.value;
   console.log("player C: " + player3);

   selectedElement = document.getElementById("player4");
   playersInput[3] = selectedElement.value;
   console.log("player D: " + player4);

   if(playersInput[0]==="Oren" && playersInput[1]==="Tsion")
      comment = getCopyrightsComment(questsVar);


   selectedElement = document.getElementById("userName");
   userName = selectedElement.value;
   
   selectedElement = document.getElementById("startCode");
   startCode = selectedElement.value * 1;
   

  if(quizType === '0')
  	var typeOfGame = "סוג המשחק: " + gameTypeText[gameType] + "</br>" + "מבנה: " + gameStructure[gameType] + "</br>";
  else
        var typeOfGame = "סוג השאלון: " + quizTypeText[quizType - 1] + "</br>" + "</br>";

  if(quizType === '0')
        var gameParameters = "דרגת החשיפה: " + exposeLevelText[exposeLevel] + "</br>" + "שכר עבור נקודה: " + selary + " " + currency + "</br>" + "משתנה גיוון שאלות: " + questsVar + "</br>";
  else if(quizType === '7' || quizType === '8' || quizType === '9' || quizType === '10')
  	var gameParameters = "דרגת החשיפה: לא רלוונטי" + "</br>" + "שכר עבור נקודה: אין" + "</br>" + "משתנה גיוון שאלות: " + questsVar + "</br>";
  else
        var gameParameters = "דרגת החשיפה: " + exposeLevelText[exposeLevel] + "</br>" + "שכר עבור נקודה: אין" + "</br>" + "משתנה גיוון שאלות: " + questsVar + "</br>";

  if(quizType === '0')  
  	var players = "הנישומים (משלחי יד): " + playersInput[0] + ", " + playersInput[1] + ", " + playersInput[2] + ", " + playersInput[3] + "</br>";
  else if (quizType === '7' || quizType === '8' || quizType === '9' || quizType === '10')
        var players = "הנישומים: שאלון ידע כללי לנישום יחיד" + "</br>";
  else
        var players = "הנישומים: שאלון ארץ עיר לנישום יחיד" + "</br>";

  document.querySelector("#gameInformation").innerHTML = typeOfGame + gameParameters + players + comment;
 
}


function checkStartCode1200(userName, startCode)
{
        
     var gimValue = gimatricValue(userName);

     if (startCode === gimValue * 37 + 64812)
        return true ;
     else
        return false;
    
  
}




function checkStartCode3000(userName, startCode)
{
   
     var gimValue = gimatricValue(userName);

     if (startCode === gimValue * 43 + 21846)
        return true ;
     else
        return false;
    
  

}


function gimatricValue(checkedWord)
{
   var gimatricValue = 0;

   for(var i=0; i<checkedWord.length; i++)
   {  
     switch(checkedWord[i])
     {
        case 'א':
        gimatricValue+=1;
        break;        
        
        case 'ב':
        gimatricValue+=2;
        break;
        
        case 'ג':
        gimatricValue+=3;
        break;        

        case 'ד':
        gimatricValue+=4;
        break;        
 
        case 'ה':
        gimatricValue+=5;
        break;        

        case 'ו':
        gimatricValue+=6;
        break;        

        case 'ז':
        gimatricValue+=7;
        break;        

        case 'ח':
        gimatricValue+=8;
        break;        

        case 'ט':
        gimatricValue+=9;
        break;        

        case 'י':
        gimatricValue+=10;
        break;                

        case 'כ':
        case 'ך':
        gimatricValue+=20;
        break;        

        case 'ל':
        gimatricValue+=30;
        break;        
        
        case 'מ':
        case 'ם':
        gimatricValue+=40;
        break;
        
        case 'נ':
        case 'ן':
        gimatricValue+=50;
        break;        

        case 'ס':
        gimatricValue+=60;
        break;        
 
        case 'ע':
        gimatricValue+=70;
        break;        

        case 'פ':
        case 'ף':
        gimatricValue+=80;
        break;        

        case 'צ':
        case 'ץ':
        gimatricValue+=90;
        break;        

        case 'ק':
        gimatricValue+=100;
        break;        

        case 'ר':
        gimatricValue+=200;
        break;        

        case 'ש':
        gimatricValue+=300;
        break;                

        case 'ת':
        gimatricValue+=400;
        break;        


     }
    
   }
  
   return gimatricValue;
}




function retRandomizeString(type)
{
   var profession = ["סוור","זבנית","חנווני","גלב","נפח","מסגר","חרש מתכת","חרש עץ","חרט","לבלר","קצרנית","פקיד קבלה","פקיד בנק","פקיד עירייה","פקיד בכיר","טבח","נחתום","כבאי","שוטר מקוף","פרדסן","רפתן","לולן","חקלאי","כורם","מאכער","עמיל מכס","כורך","דפס","כרטיסן","מודד","בנאי","טפסן","שרברב","חייט","סנדלר","תופרת","סתת","שרטט","קדר","עגלון","חצרן","סניטר","ספן","רוכל","תגרן","משכונאית"];

   var currency = ['ל"י', 'מיל', 'גרוש', 'ג"מ', 'שקל','זוזים','בישליק','לא"י'];   

   //var currency = ['ל"י', 'מיל', 'גרוש', 'ג"מ', 'שקל'];
   var randomString;
  
   switch (type)
   {
     case 1:  //proffession
     var randomNum = Math.floor(Math.random() * profession.length);
     randomString = profession[randomNum];
     break;

     case 2:  //currency
     var randomNum = Math.floor(Math.random() * currency.length);
     randomString = currency[randomNum];
     break; 
     
     default: 
     var randomNum = Math.floor(Math.random() * currency.length);
     randomString = "randomNum: " + randomNum;
     break; 
    

   }

   return randomString;

}




function getCopyrightsComment(questsVar)
{
   var comment;

   switch(questsVar)
   {
      
      case "240":
      comment = "כל הזכויות שמורות לאורן ציאון ©";
      break;

      case "243":
      comment = "מספר זהות: 024052433 ©";
      break;

      case "433":
      comment = "ת.ד. 244, ד.נ. חפר 3887000";
      break;

      case "524":
      comment = "orentsion@gmail.com";
      break;

      default:
      comment = "כל הזכויות שמורות לבינהטון ©";
      break;

   }

  return comment;

}
