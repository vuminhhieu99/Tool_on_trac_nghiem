<template>
  <div class="">
    <h1>Bài kiểm tra trắc nghiệm</h1>
    <div id="quiz-container">
      <div 
        v-for="(question, questionIndex) in questions" 
        :key="questionIndex" 
        class="question"
        :class="{ 'incorrect-question': isSubmitted && currentAnswers[questionIndex] !== question.correctAnswer }"
      >
        <h3><span class="question-number">{{ questionIndex + 1 }}.</span> {{ question.question }}</h3>
        <div class="options">
          <div 
            v-for="(option, optionIndex) in question.options" 
            :key="optionIndex" 
            class="option"
            :class="{
              'correct-answer': isSubmitted && optionIndex === question.correctAnswer,
              'incorrect-answer': isSubmitted && optionIndex === currentAnswers[questionIndex] && optionIndex !== question.correctAnswer
            }"
            @click="!isSubmitted && selectAnswer(questionIndex, optionIndex)"
          >
            <input
              type="radio"
              :name="'question' + questionIndex"
              :value="optionIndex"
              :id="'q' + questionIndex + 'o' + optionIndex"
              :disabled="isSubmitted"
              v-model="currentAnswers[questionIndex]"
            >
            <label :for="'q' + questionIndex + 'o' + optionIndex">{{ option }}</label>
          </div>
        </div>
      </div>
    </div>
    <div class="button-container">
      <button id="submit-btn" @click="submitQuiz">Nộp bài</button>
      <button id="reset-btn" @click="resetQuiz">Làm lại</button>
    </div>
    <div id="result" class="result">{{ result }}</div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'HelloWorld',
  setup() {
    const result = ref('')
    const currentAnswers = ref([])
    const isSubmitted = ref(false)
    const questions = ref([
    {
    "question": "Joe has become very fat recently. - Yes, it’s because she drinks _____ beer.",
    "options": ["many", "a lot of", "much", "some"],
    "correctAnswer": 1
  },
  {
    "question": "Could I ______ your phone? My battery is dead.",
    "options": ["borrow", "lend", "hire", "rent"],
    "correctAnswer": 0
  },
  {
    "question": "We didn’t spend much money, only ______.",
    "options": ["a little", "a few", "few", "little"],
    "correctAnswer": 0
  },
  {
    "question": "Jenifer is ______ much progress with her Spanish.",
    "options": ["making", "doing", "having", "taking"],
    "correctAnswer": 0
  },
  {
    "question": "People _____ outlook on life is optimistic are usually happy people.",
    "options": ["whom", "who", "which", "whose"],
    "correctAnswer": 3
  },
  {
    "question": "The hotel is so expensive, they _____ sixty pounds for bed and breakfast.",
    "options": ["take", "pay", "cost", "charge"],
    "correctAnswer": 3
  },
  {
    "question": "This factory has increased its ______ by 20 percent this year.",
    "options": ["make-up", "product", "output", "exposure"],
    "correctAnswer": 2
  },
  {
    "question": "Please wait for a moment! It ______ heavily.",
    "options": ["is raining", "rains", "was raining", "will rain"],
    "correctAnswer": 0
  },
  {
    "question": "______, I can’t go to the conference as I’ve got to go to Sydney on business.",
    "options": ["Badly", "Personally", "Unfortunately", "Suddenly"],
    "correctAnswer": 2
  },
  {
    "question": "The woman _____ purse I found has offered to give me a reward.",
    "options": ["who", "whose", "which", "that"],
    "correctAnswer": 1
  },
  {
    "question": "Thousands of buildings fell down during a severe _____.",
    "options": ["rain", "earthquake", "flood", "wind"],
    "correctAnswer": 1
  },
  {
    "question": "I _____ my plane and I had to wait twelve hours for the next one.",
    "options": ["refused", "lost", "caught", "missed"],
    "correctAnswer": 3
  },
  {
    "question": "Be careful with your gun, you may _____ somebody.",
    "options": ["hurt", "injure", "wound", "ache"],
    "correctAnswer": 0
  },
  {
    "question": "I had a really bad cold yesterday so I had to _____ some medicine.",
    "options": ["catch", "give", "drink", "take"],
    "correctAnswer": 3
  },
  {
    "question": "You can’t tell what someone is like from their _____.",
    "options": ["looking", "personality", "character", "appearance"],
    "correctAnswer": 3
  },
  {
    "question": "Mary is a friendly girl who _____ everyone she meets.",
    "options": ["goes out", "gets on with", "gets over", "gets well with"],
    "correctAnswer": 1
  },
  {
    "question": "I’ll get my husband a shirt for his birthday _____ I find something better.",
    "options": ["until", "unless", "although", "if"],
    "correctAnswer": 3
  },
  {
    "question": "I don’t mind you _____ home late as long as you don’t make so much noise.",
    "options": ["went", "to go", "go", "going"],
    "correctAnswer": 3
  },
  {
    "question": "If someone _____ into the store, smile and say ‘May I help you?’",
    "options": ["come", "comes", "would come", "came"],
    "correctAnswer": 1
  },
  {
    "question": "_____ you _____ this program or can I turn the TV off?",
    "options": ["Do/ watch", "Did/ watch", "Were/ watching", "Are/ watching"],
    "correctAnswer": 3
  },
  {
    "question": "You are late again. Try to be _____ in the future.",
    "options": ["punctual", "certain", "accurate", "right"],
    "correctAnswer": 0
  },
  {
    "question": "Even when parents no longer live together, they each other to be _____ for children.",
    "options": ["perfect", "powerful", "responsible", "available"],
    "correctAnswer": 2
  },
  {
    "question": "She’s the most ______ secretary I’ve ever had.",
    "options": ["efficient", "working", "industrial", "practiced"],
    "correctAnswer": 0
  },
  {
    "question": "I am sorry. I forgot ______ a table at the restaurant for you.",
    "options": ["reserve", "to be reserved", "reserving", "to reserve"],
    "correctAnswer": 3
  },
  {
    "question": "If you go to the gym _____, your level of fitness will improve.",
    "options": ["normal", "normally", "regular", "regularly"],
    "correctAnswer": 3
  },
  {
    "question": "A (n) _____ person likes arguing and can be violent.",
    "options": ["talkative", "generous", "active", "aggressive"],
    "correctAnswer": 3
  },
  {
    "question": "My father can’t eat shrimps because he’s allergic _____ them.",
    "options": ["of", "to", "on", "by"],
    "correctAnswer": 1
  },
  {
    "question": "The children felt _____ when their mother came back home.",
    "options": ["interesting", "excited", "exciting", "excitedly"],
    "correctAnswer": 1
  },
  {
    "question": "You look hot in that coat. Why don’t you _____?",
    "options": ["put it on", "take it off", "put it away", "take it out"],
    "correctAnswer": 1
  },
  {
    "question": "My mum _____ the bus to work every morning, but Dad drives.",
    "options": ["goes", "catches", "runs", "does"],
    "correctAnswer": 1
  },
  {
    "question": "We _____ our money going to that movie. It’s boring.",
    "options": ["paid", "wasted", "spent", "used"],
    "correctAnswer": 1
  },
  {
    "question": "Ms. Smith was very _____ when she received the wrong letter.",
    "options": ["confusing", "confused", "confuse", "confuses"],
    "correctAnswer": 1
  },
  {
    "question": "I finally managed _____ my passport and then left for the airport.",
    "options": ["to find", "finding", "find", "to finding"],
    "correctAnswer": 0
  },
  {
    "question": "Lisa has been having dance classes _____ she was 4 years old.",
    "options": ["for", "when", "from", "since"],
    "correctAnswer": 3
  },
  {
    "question": "She was unable to warn her mother that she would be late because the telephone was _____.",
    "options": ["out of work", "out of order", "off work", "off duty"],
    "correctAnswer": 1
  },
  {
    "question": "What _____ milk shake do you want strawberry, chocolate or orange?",
    "options": ["taste", "type", "flavor", "kind"],
    "correctAnswer": 2
  },
  {
    "question": "Because his argument was so confusing, _____ people understand it.",
    "options": ["much", "few", "little", "many"],
    "correctAnswer": 1
  },
  {
    "question": "I promised to phone my friends tonight so I mustn’t forget. Please _____ me!",
    "options": ["remember", "remind", "report", "repeat"],
    "correctAnswer": 1
  },
  {
    "question": "The village was _____ destroyed in an earthquake.",
    "options": ["completely", "complete", "quite", "very"],
    "correctAnswer": 0
  },
  {
    "question": "I’ll show you around the city when you _____ to visit me.",
    "options": ["will be coming", "are coming", "will come", "come"],
    "correctAnswer": 3
  },
  {
    "question": "We decided not to go camping because of the _____ rain.",
    "options": ["great", "heavy", "amount", "extra"],
    "correctAnswer": 1
  },
  {
    "question": "Watch out! or you _____ off the boat.",
    "options": ["are falling", "fall", "are going to fall", "will fall"],
    "correctAnswer": 3
  },
  {
    "question": "It soon became _____ that no one was going to come to her party.",
    "options": ["clear", "really", "regular", "hardly"],
    "correctAnswer": 0
  },
  {
    "question": "Sam was _____ when she fell off the horse.",
    "options": ["embarrassed", "annoying", "embarrassing", "disappointed"],
    "correctAnswer": 0
  },
  {
    "question": "My father bought a motorbike _____ costs two thousand dollars.",
    "options": ["whose", "who", "which", "of which"],
    "correctAnswer": 2
  },
  {
    "question": "Our flight from Amsterdam to London was delayed _____ the heavy fog.",
    "options": ["because of", "in spite of", "because", "although"],
    "correctAnswer": 0
  },
  {
    "question": "Bob is a person _____ friends trust him.",
    "options": ["whom", "where", "whose", "that"],
    "correctAnswer": 2
  },
  {
    "question": "It rained so _____ that after only half an hour everywhere was flooded.",
    "options": ["heavily", "suddenly", "more heavily", "hardly"],
    "correctAnswer": 0
  },
  {
    "question": "For Christmas, I got _____ book and _____ latest CD by my favorite band.",
    "options": ["-/ a", "a/ the", "a/ a", "-/ the"],
    "correctAnswer": 1
  },
  {
    "question": "She has been sleeping for 10 hours. You _____ wake her up.",
    "options": ["must", "shouldn’t", "would like to", "might"],
    "correctAnswer": 1
  },
  {
    "question": "This shirt is too _____ around the neck. I can’t breathe!",
    "options": ["tight", "practical", "rough", "smooth"],
    "correctAnswer": 0
  },
  {
    "question": "The weather has been _____ since the beginning of this summer.",
    "options": ["disappointed", "disappoint", "disappointment", "disappointing"],
    "correctAnswer": 3
  },
  {
    "question": "Paul was so _____ with his exam results that he didn’t smile the whole week.",
    "options": ["delighted", "delighting", "disappointed", "disappointing"],
    "correctAnswer": 2
  },
  {
    "question": "She spoke quietly to him _____ nobody else could hear a word.",
    "options": ["because", "although", "so that", "which"],
    "correctAnswer": 2
  },
  {
    "question": "It is _____ to listen to him boasting hours and hours about his business.",
    "options": ["boring", "bored", "fascinating", "fascinated"],
    "correctAnswer": 0
  },
  {
    "question": "She finally _____ the job because she couldn’t stand its high pressure.",
    "options": ["accepted", "adopted", "admitted", "quit"],
    "correctAnswer": 3
  },
  {
    "question": "This skirt looks nice. Would you like to _____ it on?",
    "options": ["take", "dress", "try", "put"],
    "correctAnswer": 2
  },
  {
    "question": "He never goes to bed _____ he finishes his homework.",
    "options": ["if", "unless", "when", "while"],
    "correctAnswer": 1
  },
  {
    "question": "We had a competition to see who could swim the _____.",
    "options": ["farest", "farthest", "farther", "farer"],
    "correctAnswer": 1
  },
  {
    "question": "To start the laptop, you _____ press the power button.",
    "options": ["have to", "might", "need", "can"],
    "correctAnswer": 0
  },
  {
    "question": "The bus _____ from High Street to Station Road is 60p.",
    "options": ["cost", "payment", "fare", "charge"],
    "correctAnswer": 2
  },
  {
    "question": "We had a long way to go so we _____ off very early.",
    "options": ["took", "made", "set", "put"],
    "correctAnswer": 2
  },
  {
    "question": "She spent the evening watching black and white films and ______ her nails.",
    "options": ["having", "taking", "doing", "making"],
    "correctAnswer": 2
  },
  {
    "question": "It’s better not to _____ things in case they are not returned.",
    "options": ["let", "leave", "borrow", "lend"],
    "correctAnswer": 3
  },
  {
    "question": "If you ______ yourself there is nothing in which you cannot succeed.",
    "options": ["believe in", "bring in", "trust off", "get along with"],
    "correctAnswer": 0
  },
  {
    "question": "After spending large sums of money redecorating their house, the Browns found themselves ______.",
    "options": ["in public", "in debt", "in time", "in common"],
    "correctAnswer": 1
  },
  {
    "question": "A car collided ______ a lorry on the motorway.",
    "options": ["against", "into", "on", "with"],
    "correctAnswer": 3
  },
  {
    "question": "There ______ four armchairs and a big table in her city hall.",
    "options": ["is", "use to be", "be", "are"],
    "correctAnswer": 3
  },
  {
    "question": "I am sure it’s good to be well-known, but _____ isn’t everything.",
    "options": ["fame", "boss", "succeed", "knowledge"],
    "correctAnswer": 0
  },
  {
    "question": "She’s ______ out for lunch, she’ll be back at 2 o’clock.",
    "options": ["gone", "be", "get", "been"],
    "correctAnswer": 0
  },
  {
    "question": "My car would not start, ______ Jenny’s started immediately.",
    "options": ["however", "nevertheless", "though", "whereas"],
    "correctAnswer": 3
  },
  {
    "question": "I locked the door and left him by______.",
    "options": ["myself", "itself", "ourselves", "himself"],
    "correctAnswer": 0
  },
  {
    "question": "Welcome you all to my city! I hope you will make ______ at home.",
    "options": ["yourselves", "yourself", "myself", "ourselves"],
    "correctAnswer": 0
  },
  {
    "question": "When Carlos was leaving, the whole family went to the airport to see him ______.",
    "options": ["out", "on", "off", "away"],
    "correctAnswer": 2
  },
  {
    "question": "We need a/ an ______ to take the people hurt in a road accident to hospital.",
    "options": ["ambulance", "emergency", "remedy", "operation"],
    "correctAnswer": 0
  },
  {
    "question": "The students are working ______ for the exam.",
    "options": ["hard", "hardly", "strongly", "efficient"],
    "correctAnswer": 0
  },
  {
    "question": "He’s just ______ to the bank so you could ask him to lend you some money.",
    "options": ["been", "reached", "got", "gone"],
    "correctAnswer": 3
  },
  {
    "question": "You should eat a variety of foods to stay ______.",
    "options": ["strongly", "healthful", "healthy", "wealthy"],
    "correctAnswer": 2
  },
  {
    "question": "Every time she’s late, she says it’s because her alarm clock didn’t ______.",
    "options": ["come on", "go off", "make out", "carry on"],
    "correctAnswer": 1
  },
  {
    "question": "Why don’t you ______ badminton or swimming? You need more exercise.",
    "options": ["take off", "take after", "take up", "take on"],
    "correctAnswer": 2
  },
  {
    "question": "He is looking for a part-time job _____ gain some practical experience.",
    "options": ["so that", "order to", "in order that", "so as to"],
    "correctAnswer": 0
  },
  {
    "question": "Some of the names on the list had been crossed ______.",
    "options": ["from", "out", "on", "away"],
    "correctAnswer": 1
  },
  {
    "question": "I have a number of ______ to make about this restaurant so I want to see the manager.",
    "options": ["complaints", "reclamations", "accusations", "claims"],
    "correctAnswer": 0
  },
  {
    "question": "To our _____, Henry’s illness proved not to be as serious as we had feared.",
    "options": ["relief", "eyes", "anxiety", "worried"],
    "correctAnswer": 0
  },
  {
    "question": "There was ______ traffic, so the journey didn’t take very long.",
    "options": ["no much", "little", "not many", "a little"],
    "correctAnswer": 1
  },
  {
    "question": "Could you ______ the laundry today? We have no clean clothes.",
    "options": ["do", "carry", "have", "make"],
    "correctAnswer": 0
  },
  {
    "question": "Apprentices are requested to do several year’s _____.",
    "options": ["coaching", "education", "training", "formation"],
    "correctAnswer": 2
  },
  {
    "question": "She was in ________ of a large number of men.",
    "options": ["management", "leadership", "direction", "charge"],
    "correctAnswer": 3
  },
  {
    "question": "The problem is easy enough but ______ could answer it.",
    "options": ["few", "many", "a lot of", "a little"],
    "correctAnswer": 0
  },
  {
    "question": "You look _____ in that dress. Are you going to the party?",
    "options": ["disappointed", "awful", "fantastic", "fascinating"],
    "correctAnswer": 2
  },
  {
    "question": "Many different pieces of birds migrate everywhere ______ the cold weather.",
    "options": ["avoiding", "avoid", "to avoid", "to avoiding"],
    "correctAnswer": 2
  },
  {
    "question": "Your business card should have your contact ______.",
    "options": ["figures", "information", "announcement", "report"],
    "correctAnswer": 1
  },
  {
    "question": "The food was great _____ it was very expensive.",
    "options": ["despite", "in spite", "although", "however"],
    "correctAnswer": 2
  },
  {
    "question": "George put his mobile phone on vibrate, ___ he didn’t want his teacher to hear if somebody called him.",
    "options": ["because of", "because", "although", "in order to"],
    "correctAnswer": 1
  },
  {
    "question": "You ______ go to the supermarket! I’ve already been to.",
    "options": ["should", "mustn’t", "can’t", "needn’t"],
    "correctAnswer": 3
  },
  {
    "question": "Parents today don’t have much time to ______ of their children.",
    "options": ["look after", "take care", "care for", "all of the above"],
    "correctAnswer": 3
  },
  {
    "question": "We learn foreign languages ______ know more about other people and countries.",
    "options": ["so that", "in order to", "in order that", "so as"],
    "correctAnswer": 1
  },
  {
    "question": "Working all day and studying at night can be very ______.",
    "options": ["stressful", "stressing", "stressed", "pressure"],
    "correctAnswer": 0
  },
  {
    "question": "Danise ______ at the stadium until she finds a better job.",
    "options": ["is working", "was working", "works", "used to work"],
    "correctAnswer": 0
  },
  {
    "question": "While I was trying to help Tom with his math, I got ____ because he wouldn’t pay attention to.",
    "options": ["impressed", "worried", "worrying", "nervous"],
    "correctAnswer": 3
  },
  {
    "question": "When I get home from work, I’m going to take a long ______ bath.",
    "options": ["tiring", "tired", "relaxing", "relaxed"],
    "correctAnswer": 2
  },
  {
    "question": "I don’t know much about computers so I asked the assistant for ______ advice.",
    "options": ["a little", "a lot", "a few", "many"],
    "correctAnswer": 0
  },
  {
    "question": "______ social networking site like Facebook or Twitter is very popular now.",
    "options": ["Using", "To using", "Use", "Used"],
    "correctAnswer": 0
  },
  {
    "question": "Most of my friends are used ______ their summer vacation in the countryside.",
    "options": ["spending", "to spend", "spend", "to spending"],
    "correctAnswer": 3
  },
  {
    "question": "If you are ______ Ms. Rogers, you will find her in the board room.",
    "options": ["looking to", "looking for", "looking into", "looking at"],
    "correctAnswer": 1
  },
  {
    "question": "Tony is very disappointed ______ the result of the exam.",
    "options": ["with", "of", "for", "about"],
    "correctAnswer": 0
  },
  {
    "question": "Leon never ______ about it, but he was once a world champion skier.",
    "options": ["is talking", "talked", "talk", "talks"],
    "correctAnswer": 3
  },
  {
    "question": "My clothes are too loose because I’ve ______ so much weight.",
    "options": ["put on", "lost", "cut down", "taken off"],
    "correctAnswer": 1
  },
  {
    "question": "Please _____ and see us some time. You’re always welcome.",
    "options": ["come to", "come away", "come around", "come about"],
    "correctAnswer": 2
  },
  {
    "question": "I had to give full _____ of my camera when I reported it stolen.",
    "options": ["description", "information", "detail", "account"],
    "correctAnswer": 0
  },
  {
    "question": "I think there’s a picture of the hotel _____ the first page.",
    "options": ["on", "at", "to", "in"],
    "correctAnswer": 0
  },
  {
    "question": "There’s no answer at the office. Let’s _____ Forster’s mobile.",
    "options": ["to calling", "calling", "call", "to call"],
    "correctAnswer": 2
  },
  {
    "question": "The driver _____ a speeding ticket. The police are right behind him.",
    "options": ["will get", "is going to get", "is getting", "gets"],
    "correctAnswer": 1
  },
  {
    "question": "I gave the assistant ten euros and she gave me four euros _____",
    "options": ["cash", "money", "change", "coins"],
    "correctAnswer": 2
  },
  {
    "question": "The children won’t go to sleep _____ we leave a light on outside their room.",
    "options": ["except", "unless", "in spite of", "but"],
    "correctAnswer": 1
  },
  {
    "question": "I’m sorry but the dress you want is not _____ in red.",
    "options": ["possible", "economical", "available", "suitable"],
    "correctAnswer": 2
  },
  {
    "question": "She used to _____ her living by delivering vegetables to a local market.",
    "options": ["make", "get", "earn", "win"],
    "correctAnswer": 2
  },
  {
    "question": "You will spend at least one year working abroad _____ you can find out how things operate overseas.",
    "options": ["so that", "because", "as long as", "so as to"],
    "correctAnswer": 0
  },
  {
    "question": "Many buildings which are currently in disuse could be _____ to other purposes.",
    "options": ["put", "changed", "employed", "used"],
    "correctAnswer": 1
  },
  {
    "question": "We were lucky to get the tickets for the first _____ of the new concert.",
    "options": ["action", "performance", "publication", "operation"],
    "correctAnswer": 1
  }
    ])
    // Hàm chọn đáp án
    const selectAnswer = (questionIndex, optionIndex) => {
      if (!isSubmitted.value) {
        currentAnswers.value[questionIndex] = optionIndex
      }
    }

    // Hàm kiểm tra kết quả
    const checkAnswers = () => {
      let correctCount = 0
      questions.value.forEach((question, index) => {
        if (currentAnswers.value[index] === question.correctAnswer) {
          correctCount++
        }
      })
      result.value = `Số câu trả lời đúng: ${correctCount}/${questions.value.length}`
    }

    // Xử lý nộp bài
    const submitQuiz = () => {
      if (!isSubmitted.value) {
        isSubmitted.value = true
        checkAnswers()
      }
    }

    // Xử lý làm lại
    const resetQuiz = () => {
      isSubmitted.value = false
      currentAnswers.value = new Array(questions.value.length).fill(null)
      result.value = ''
    }

    // Khởi tạo quiz khi component được mount
    onMounted(() => {
      currentAnswers.value = new Array(questions.value.length).fill(null)
    })

    return {
      result,
      questions,
      currentAnswers,
      isSubmitted,
      submitQuiz,
      resetQuiz,
      selectAnswer
    }
  }
}
</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.container {
    max-width: 1400px;
    margin: 2rem auto;
    padding: 2rem;
    background-color: white;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    max-height: 90vh;
    overflow-y: auto;
}

h1 {
    text-align: center;
    margin-bottom: 2rem;
    color: #333;
    position: sticky;
    top: 0;
    background-color: white;
    padding: 1rem 0;
    z-index: 2;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

#quiz-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.question {
    margin-bottom: 1rem;
    padding: 0.8rem;
    border: 1px solid #ddd;
    border-radius: 5px;
    transition: background-color 0.3s;
    position: relative;
    background-color: #fafafa;
}

.incorrect-question {
    background-color: #e0e0e0;
    border-color: #bdbdbd;
}

.question h3 {
    margin-bottom: 0.8rem;
    color: #444;
    font-size: 0.85rem;
    line-height: 1.3;
}

.options {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    padding-top: 0.4rem;
}

.option {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.3rem;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.3s;
    font-size: 0.8rem;
}

.option:hover {
    background-color: #f0f0f0;
}

.option label {
    cursor: pointer;
    flex: 1;
}

.correct-answer {
    color: #4CAF50;
    font-weight: bold;
}

.incorrect-answer {
    color: #f44336;
    font-weight: bold;
}

.button-container {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-top: 2rem;
    position: sticky;
    bottom: 0;
    background-color: white;
    padding: 1rem 0;
    z-index: 2;
    box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
}

button {
    padding: 0.8rem 1.5rem;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
    transition: background-color 0.3s;
}

#submit-btn {
    background-color: #4CAF50;
    color: white;
}

#submit-btn:hover {
    background-color: #45a049;
}

#reset-btn {
    background-color: #f44336;
    color: white;
}

#reset-btn:hover {
    background-color: #da190b;
}

.result {
    margin-top: 2rem;
    text-align: center;
    font-size: 1.2rem;
    font-weight: bold;
    position: sticky;
    bottom: 80px;
    background-color: white;
    padding: 1rem 0;
    z-index: 1;
}

.question-number {
    color: #666;
    margin-right: 8px;
    font-weight: bold;
}

/* Responsive design cho màn hình nhỏ */
@media (max-width: 1200px) {
    #quiz-container {
        grid-template-columns: 1fr 1fr 1fr;
        gap: 1.2rem;
    }
}

@media (max-width: 900px) {
    #quiz-container {
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
}

@media (max-width: 768px) {
    .container {
        max-width: 100%;
        margin: 1rem;
        padding: 1rem;
    }
    
    #quiz-container {
        grid-template-columns: 1fr;
        gap: 1rem;
    }
    
    .question {
        margin-bottom: 1rem;
        padding: 0.8rem;
    }
    
    .question h3 {
        font-size: 0.9rem;
    }
    
    .option {
        font-size: 0.85rem;
        padding: 0.3rem;
    }
}
</style>
