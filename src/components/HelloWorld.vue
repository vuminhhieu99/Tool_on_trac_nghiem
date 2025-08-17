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
    "question": "Come on, Fred! Get ___ on! I can’t wait here all day.",
    "options": ["moving", "a move", "some moves", "your moves"],
    "correctAnswer": 0
  },
  {
    "question": "He got the ___ for constantly being late.",
    "options": ["bag", "pouch", "sack", "purse"],
    "correctAnswer": 2
  },
  {
    "question": "Could I ___ your phone? My battery’s dead.",
    "options": ["borrow", "lend", "hire", "rent"],
    "correctAnswer": 0
  },
  {
    "question": "If someone is not likely to pass an exam, we say his chances are ___.",
    "options": ["frail", "slim", "weak", "faint"],
    "correctAnswer": 1
  },
  {
    "question": "I didn’t want to be disturbed, so I __ my mobile phone.",
    "options": ["turned out", "turned up", "switched on", "switched off"],
    "correctAnswer": 3
  },
  {
    "question": "Jenifer is ___ much progress with her Spanish.",
    "options": ["having", "doing", "making", "taking"],
    "correctAnswer": 2
  },
  {
    "question": "There was a man sitting on the pier earlier. He was __ a painting of the boats.",
    "options": ["taking", "having", "doing", "making"],
    "correctAnswer": 3
  },
  {
    "question": "Dinner will be ready but __ we have time for a drink before then.",
    "options": ["suddenly", "currently", "lately", "presently"],
    "correctAnswer": 3
  },
  {
    "question": "Joe has become very fat recently. – Yes, it’s because she drinks __ beer.",
    "options": ["plenty", "much", "a lot of", "many"],
    "correctAnswer": 2
  },
  {
    "question": "She walked down the street, stopping often to look at the __ windows.",
    "options": ["shop’s", "shops’", "shop", "shops"],
    "correctAnswer": 1
  },
  {
    "question": "They search __ for the missing documents but they were never found.",
    "options": ["up and down", "back and forth", "high and low", "to and for"],
    "correctAnswer": 2
  },
  {
    "question": "The CEO of the company ___ some interesting observations during his visit to our department.",
    "options": ["made", "had", "did", "took"],
    "correctAnswer": 0
  },
  {
    "question": "They were all run __ their feet during the election campaign.",
    "options": ["into", "off", "down", "over"],
    "correctAnswer": 2
  },
  {
    "question": "Some of the names on the list had been crossed ___.",
    "options": ["out", "on", "from", "away"],
    "correctAnswer": 0
  },
  {
    "question": "I know that smoking is bad for my health, and I really want to ___.",
    "options": ["leave out it", "give up it", "leave it out", "give it up"],
    "correctAnswer": 3
  },
  {
    "question": "I can’t study because my little sister won’t leave me alone. She’s a pain in the __.",
    "options": ["neck", "ankle", "head", "elbow"],
    "correctAnswer": 0
  },
  {
    "question": "Can I use your phone? – I’m afraid not. It’s out of __ at the moment.",
    "options": ["order", "connection", "line", "function"],
    "correctAnswer": 0
  },
  {
    "question": "I locked the door and left him by __.",
    "options": ["itself", "myself", "ourselves", "himself"],
    "correctAnswer": 3
  },
  {
    "question": "She’s __ out for lunch – she’ll be back at two o’clock.",
    "options": ["gone", "been", "be", "get"],
    "correctAnswer": 0
  },
  {
    "question": "The secretary told me to hold __ while she tried to find you.",
    "options": ["the line", "on to the line", "the phone", "on to the phone"],
    "correctAnswer": 0
  },
  {
    "question": "She’s the most __ secretary I’ve ever had.",
    "options": ["efficient", "practiced", "industrial", "working"],
    "correctAnswer": 0
  },
  {
    "question": "We didn’t spend much money, only ___.",
    "options": ["a few", "few", "a little", "little"],
    "correctAnswer": 2
  },
  {
    "question": "Every time she’s late, she says it’s because her alarm clock didn’t __.",
    "options": ["come on", "go off", "make out", "carry on"],
    "correctAnswer": 1
  },
  {
    "question": "There __ a table and three chairs in her new bedroom.",
    "options": ["is", "be", "use to be", "are"],
    "correctAnswer": 0
  },
  {
    "question": "The bus stop wasn’t near the hotel, so we had to walk __ way.",
    "options": ["a long enough", "a quite long", "quite a long", "an enough long"],
    "correctAnswer": 2
  },
  {
    "question": "Be careful on the highway this morning! You can’t __ far in this fog.",
    "options": ["see", "stare", "look", "watch"],
    "correctAnswer": 0
  },
  {
    "question": "He drives __ when he’s in a hurry.",
    "options": ["really fastly", "real fast", "really fast", "real fastly"],
    "correctAnswer": 2
  },
  {
    "question": "It’s extremely difficult to get a visa for Saudi Arabia. There’s a lot of ___.",
    "options": ["green tape", "green ribbon", "red tape", "red ribbon"],
    "correctAnswer": 2
  },
  {
    "question": "She was __ of deciding anything for herself.",
    "options": ["incapable", "incompetent", "unable", "ineffective"],
    "correctAnswer": 0
  },
  {
    "question": "When Carlos was leaving, the whole family went to the airport to see him ___.",
    "options": ["out", "on", "away", "off"],
    "correctAnswer": 3
  },
  {
    "question": "Be careful with your gun, you may…somebody.",
    "options": ["hurt", "injure", "ache", "wound"],
    "correctAnswer": 1
  },
  {
    "question": "While I was trying to help Tim with his maths, I got… because he wouldn’t pay attention to what I was saying.",
    "options": ["annoying", "nervous", "impatient", "worried"],
    "correctAnswer": 2
  },
  {
    "question": "She has been sleeping for 10 hours! You… her up.",
    "options": ["would like to wake", "shouldn’t wake", "might wake", "must wake"],
    "correctAnswer": 3
  },
  {
    "question": "“I finally got all the books on the shelves.’’ “Look out! The ones on the top…’’",
    "options": ["is falling", "are going to fall", "will fall", "are falling"],
    "correctAnswer": 1
  },
  {
    "question": "I bought these shoes in the sale. They were a real…",
    "options": ["bargain", "economy", "purpose", "cheap"],
    "correctAnswer": 0
  },
  {
    "question": "Bob is a person… friends trust him.",
    "options": ["that", "whose", "whom", "where"],
    "correctAnswer": 1
  },
  {
    "question": "Leon never… about it, but he was once a world champion skier.",
    "options": ["talks", "talked", "talk", "is talking"],
    "correctAnswer": 0
  },
  {
    "question": "The problem is easy enough, but… students could answer it.",
    "options": ["a lot of", "a little", "few", "many"],
    "correctAnswer": 2
  },
  {
    "question": "Mr. Dupont had no… how long it would take to drive downtown.",
    "options": ["idea", "understanding", "knowledge", "belief"],
    "correctAnswer": 0
  },
  {
    "question": "I… my plane and I had to wait twelve hours for the next one.",
    "options": ["lost", "caught", "refused", "missed"],
    "correctAnswer": 3
  },
  {
    "question": "My favourite… at school was history.",
    "options": ["theme", "topic", "subject", "class"],
    "correctAnswer": 2
  },
  {
    "question": "James is going to be late. His car has…",
    "options": ["broken out", "broken in", "broken down", "broken up"],
    "correctAnswer": 2
  },
  {
    "question": "Parents today don’t have much time to… of their children.",
    "options": ["all of the above", "look after", "take care", "care for"],
    "correctAnswer": 2
  },
  {
    "question": "Even when parents no longer live together, they each continue to be … for their children.",
    "options": ["available", "perfect", "powerful", "responsible"],
    "correctAnswer": 3
  },
  {
    "question": "It was a … cold evening.",
    "options": ["awful", "wonderfully", "terribly", "terrible"],
    "correctAnswer": 2
  },
  {
    "question": "Alice finally … the job because she couldn’t stand its high pressure anymore.",
    "options": ["accepted", "adopted", "quit", "admitted"],
    "correctAnswer": 2
  },
  {
    "question": "The antibiotic penicillin was discovered … chance.",
    "options": ["with", "on", "by", "of"],
    "correctAnswer": 2
  },
  {
    "question": "She spoke quietly to him … nobody else could hear a word.",
    "options": ["so that", "which", "although", "because"],
    "correctAnswer": 0
  },
  {
    "question": "Tony is very disappointed … the result of the exam.",
    "options": ["of", "about", "with", "for"],
    "correctAnswer": 2
  },
  {
    "question": "He never goes to bed … he finishes his homework.",
    "options": ["while", "if", "when", "unless"],
    "correctAnswer": 3
  },
  {
    "question": "Most of my friends are used … their summer vacation in the countryside.",
    "options": ["to spend", "spending", "spend", "to spending"],
    "correctAnswer": 3
  },
  {
    "question": "We decided not to go camping because of the … rain.",
    "options": ["heavy", "great", "extra", "amount"],
    "correctAnswer": 0
  },
  {
    "question": "Mothers used to stay home and had … of the home and children.",
    "options": ["responsibility", "control", "power", "performance"],
    "correctAnswer": 1
  },
  {
    "question": "A … of fruit makes a more satisfying snack than a bar of chocolate.",
    "options": ["lots", "piece", "can", "glass"],
    "correctAnswer": 1
  },
  {
    "question": "Did you hear the … news? Anna is going to be the new manager.",
    "options": ["to surprise", "surprising", "surprise", "surprised"],
    "correctAnswer": 1
  },
  {
    "question": "How much do men share housework and the … of their children?",
    "options": ["care", "attention", "belief", "notice"],
    "correctAnswer": 0
  },
  {
    "question": "I feel like I have such … energy that I wonder if I’m getting sick.",
    "options": ["many", "few", "a little", "much"],
    "correctAnswer": 2
  },
  {
    "question": "When you rang, I … my bike.",
    "options": ["used to clean", "clean", "cleaned", "was cleaning"],
    "correctAnswer": 3
  },
  {
    "question": "Alan was so tired that he could … keep his eyes open.",
    "options": ["even", "hard", "still", "hardly"],
    "correctAnswer": 3
  },
  {
    "question": "Sam was … when she fell off the horse.",
    "options": ["annoying", "embarrassing", "embarrassed", "disappointed"],
    "correctAnswer": 2
  }
]
)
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
