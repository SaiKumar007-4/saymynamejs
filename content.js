// Create background section div
let backgroundSection = document.createElement('div');
backgroundSection.className = 'background-section';

// Create section
let section1 = document.createElement('section');
section1.className = 'section1';

// Create heading-element div
let headingElement = document.createElement('div');
headingElement.className = 'heading-element';

// Create h1
let mainElement = document.createElement('h1');
mainElement.className = 'main-element';
mainElement.textContent = "Say My Name";

// Create search-box div
let searchBox = document.createElement('div');
searchBox.className = 'search-box';

// Create input
let searchInput = document.createElement('input');
searchInput.type = 'text';
searchInput.id = 'searchInput';
searchInput.placeholder = 'say my name.....';

// Create mic button
let micBtn = document.createElement('button');
micBtn.className = 'mic-btn';
micBtn.title = "Speak"

// Mic SVG icon
micBtn.innerHTML = `
   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-mic-fill" viewBox="0 0 16 16">
       <path d="M5 3a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0z"/>
       <path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5"/>
   </svg>
`;

// Append input and buttons to search box
searchBox.appendChild(searchInput);
searchBox.appendChild(micBtn);

// Append heading and search box to heading element
headingElement.appendChild(mainElement);
headingElement.appendChild(searchBox);
section1.appendChild(headingElement);
backgroundSection.appendChild(section1);
document.body.appendChild(backgroundSection);

// speech recognition functionality
micBtn.addEventListener('click', () =>{
    speak("Say my name");
    if(!('webkitSpeechRecognition' in window)){
         alert("Speech recognition not supported in this browser.");
         return;
    }
    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.start();
    recognition.onresult = function(event){
    const speechResult = event.results[0][0].transcript;
    searchInput.value = speechResult;

     // check if user said "Your Heisenberg"
     if (speechResult.toLowerCase().includes("your heisenberg")){
           setTimeout(() => {
               section2();
                    }, 1000);
                }
            };

            recognition.onerror = function(event){
                console.error('Speech recognition error:', event.error);
            };
        });
     function speak(text) {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'en-US';
          window.speechSynthesis.speak(utterance);
     }
     // ENTER KEY HANDLING FOR TRANSFORMATION
      searchInput.addEventListener('keypress', function (e) {
          if (e.key === 'Enter') {
              section2();
            }
        });

      // FUNCTION: Change the entire background and show result
      function section2() {
      // Clear the existing page
            document.body.innerHTML = '';
            document.body.className = 'section-2';

            const img = document.createElement('img');
            img.src = 'https://i.pinimg.com/736x/b5/a0/9a/b5a09a141852fe5323a79d6ec5cdf438.jpg';
            img.alt = 'Heisenberg';
            img.className = 'section2-img';
            document.body.appendChild(img);

            // Create and insert quote text
            const message = document.createElement('h1');
            message.textContent = "You're goddamn right.";
            message.className = 'section2-message';
            document.body.appendChild(message);

            speak("You're goddamn right.");
            }


