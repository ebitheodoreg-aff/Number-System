const quizData = [
  {
    "question": "The least number which must be added to 7865 so that it becomes exactly divisible by 19 is:",
    "options": [
      "1",
      "7",
      "2",
      "3"
    ],
    "correct": "1"
  },
  {
    "question": "The remainder when 713 is divided by 13 is:",
    "options": [
      "8",
      "7",
      "15",
      "10"
    ],
    "correct": "10"
  },
  {
    "question": "Find the value of 72² + 41³!",
    "options": [
      "64105",
      "74105",
      "62899",
      "75105"
    ],
    "correct": "74105"
  },
  {
    "question": "Find the value of 98² + 23³!",
    "options": [
      "32451",
      "26781",
      "21771",
      "25671"
    ],
    "correct": "21771"
  },
  {
    "question": "Which of the following number is perfectly divisible by 13?",
    "options": [
      "2798",
      "2126",
      "2261",
      "2171"
    ],
    "correct": "2171"
  },
  {
    "question": "Which of the following number is perfectly divisible by 11?",
    "options": [
      "187534",
      "172458",
      "228761",
      "217187"
    ],
    "correct": "172458"
  },
  {
    "question": "The numbers 2604, 1020 and 4812 when divided by a number N give the same remainder of 12. Find the highest such number N.",
    "options": [
      "48",
      "42",
      "35",
      "37"
    ],
    "correct": "48"
  },
  {
    "question": "Find the length of the plank which can be used to measure exactly the lengths 4 m 50 cm, 9 m 90 cm, and 16 m 20 cm in the least time.",
    "options": [
      "90",
      "75",
      "69",
      "73"
    ],
    "correct": "90"
  },
  {
    "question": "Find the least number which when divided by 6,7,8 leaves a remainder of 3, but when divided by 9 leaves no remainder.",
    "options": [
      "175",
      "178",
      "171",
      "173"
    ],
    "correct": "171"
  },
  {
    "question": "The policemen at three different places on the ground blow a whistle after every 42 sec, 60 sec, and 78 sec respectively. If they all blow the whistle simultaneously at 9:30:00 hours, then at what time do they whistle again together?",
    "options": [
      "11:21 HOURS",
      "11:01 HOURS",
      "11:15 HOURS",
      "11:00 HOURS"
    ],
    "correct": "11:01 HOURS"
  },
  {
    "question": "Find the HCF of 2/3, 4/6, 8/27",
    "options": [
      "2/17",
      "2/35",
      "2/13",
      "2/27"
    ],
    "correct": "2/27"
  },
  {
    "question": "Find the unit digit of 17^153 + 31^62",
    "options": [
      "9",
      "7",
      "1",
      "8"
    ],
    "correct": "8"
  },
  {
    "question": "Find the unit digits of 4768^73 + 34^122",
    "options": [
      "4",
      "3",
      "5",
      "7"
    ],
    "correct": "4"
  },
  {
    "question": "Find the unit digit of 1761^153 + 52^62",
    "options": [
      "6",
      "5",
      "8",
      "9"
    ],
    "correct": "5"
  },
  {
    "question": "Find the unit digits of 775^97 + 56^1623",
    "options": [
      "3",
      "7",
      "9",
      "1"
    ],
    "correct": "1"
  },
  {
    "question": "Find the unit digits of 27681^93 + 93^122",
    "options": [
      "6",
      "5",
      "3",
      "0"
    ],
    "correct": "0"
  },
  {
    "question": "Which of the following number is perfectly divisible by 8?",
    "options": [
      "8935",
      "10176",
      "6360",
      "89041"
    ],
    "correct": "10176"
  },
  {
    "question": "How many trailing zeros are there in 274!?",
    "options": [
      "63",
      "56",
      "65",
      "66"
    ],
    "correct": "66"
  },
  {
    "question": "What is the last non zero digit of 15!?",
    "options": [
      "6",
      "8",
      "3",
      "0"
    ],
    "correct": "8"
  },
  {
    "question": "Find the √7569 - ∛3375",
    "options": [
      "5",
      "87",
      "48",
      "72"
    ],
    "correct": "72"
  },
  {
    "question": "How many trailing zeros are there in 1000!?",
    "options": [
      "5",
      "272",
      "249",
      "72"
    ],
    "correct": "249"
  },
  {
    "question": "What is the last non zero digit of 100!?",
    "options": [
      "6",
      "4",
      "3",
      "0"
    ],
    "correct": "4"
  },
  {
    "question": "How many prime factors are there in 2100?",
    "options": [
      "8",
      "6",
      "4",
      "7"
    ],
    "correct": "6"
  },
  {
    "question": "What is the number of prime factors of 9600?",
    "options": [
      "12",
      "36",
      "10",
      "72"
    ],
    "correct": "10"
  },
  {
    "question": "How many factors of 2^5 × 3^6 × 5^2 are perfect squares?",
    "options": [
      "24",
      "75",
      "69",
      "73"
    ],
    "correct": "24"
  },
  {
    "question": "How many factors of 2^3 × 3^3 × 5 are perfect squares?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correct": "4"
  },
  {
    "question": "How many factors of 2^6 × 5^5 × 7^6 × 10^7 are even numbers?",
    "options": [
      "1122",
      "1843",
      "1762",
      "1183"
    ],
    "correct": "1183"
  },
  {
    "question": "92! will have how many zeroes following a non-zero digit?",
    "options": [
      "20",
      "21",
      "22",
      "23"
    ],
    "correct": "21"
  },
  {
    "question": "If the number x4441 is divisible by 11, what is the face value of x?",
    "options": [
      "5",
      "3",
      "2",
      "4"
    ],
    "correct": "5"
  },
  {
    "question": "Which of the following least number divides 33,750 exactly to give a perfect square?",
    "options": [
      "6",
      "2",
      "10",
      "5"
    ],
    "correct": "6"
  },
  {
    "question": "What is the smallest integer that is a multiple of 5, 8 and 15?",
    "options": [
      "600",
      "60",
      "40",
      "120"
    ],
    "correct": "120"
  },
  {
    "question": "LCM of two numbers is 84 and their HCF is 14. If the sum of both the numbers is completely divisible by 10, then what is the LCM of both the numbers when 7 is subtracted from both the numbers?",
    "options": [
      "90",
      "120",
      "135",
      "105"
    ],
    "correct": "105"
  },
  {
    "question": "A gardener planted 1936 saplings in a garden such that there were as many rows of saplings as the columns. The number of rows planted is:",
    "options": [
      "47",
      "44",
      "48",
      "42"
    ],
    "correct": "44"
  },
  {
    "question": "The HCF and LCM of two numbers are 24 and 168 and the numbers are in the ratio 1: 7. Find the greater of the two numbers.",
    "options": [
      "168",
      "144",
      "108",
      "72"
    ],
    "correct": "168"
  },
  {
    "question": "The sum of the two numbers is 69 and their HCF and LCM are 3 and 378 respectively. Find the difference of the numbers.",
    "options": [
      "15",
      "18",
      "20",
      "16"
    ],
    "correct": "15"
  },
  {
    "question": "The ratio of the value of A to that of B is 7: 9 and B is 20 more than C. If the LCM of A and B is 315, then what is the difference between the LCM of A and C and the LCM of B and C?",
    "options": [
      "6 and 15",
      "9 and 10",
      "6 and 15",
      "18 and 10"
    ],
    "correct": "18 and 10"
  },
  {
    "question": "If the 8-digit number 789x531y is divisible by 72, then the value of (5x - 3y) is:",
    "options": [
      "2",
      "1",
      "-1",
      "0"
    ],
    "correct": "-1"
  },
  {
    "question": "Find the number of zeroes at the end in the product of 2^555 × 3^333 × 5^777 × 7^555",
    "options": [
      "888",
      "777",
      "555",
      "333"
    ],
    "correct": "555"
  },
  {
    "question": "The number of factors of 3600 is:",
    "options": [
      "43",
      "45",
      "42",
      "44"
    ],
    "correct": "45"
  },
  {
    "question": "Find the unit digit in the product of (432)^241 × (27)^141.",
    "options": [
      "4",
      "2",
      "1",
      "3"
    ],
    "correct": "4"
  },
  {
    "question": "Find the number of trailing zeroes in 42!.",
    "options": [
      "97",
      "103",
      "99",
      "105"
    ],
    "correct": "9"
  },
  {
    "question": "The traffic lights at the three different road crossings change after every 24 seconds, 48 seconds and 108 seconds respectively. If they all change simultaneously at 11:35:00 hours, then they will again change simultaneously at:",
    "options": [
      "11:36:48 hrs",
      "11:38:00 hrs",
      "11:42:12 hrs",
      "11:39:32 hrs"
    ],
    "correct": "11:42:12 hrs"
  },
  {
    "question": "Find the number of zeroes at the end of the product of the expression (15^2 × 12 × 50 × 4^2)",
    "options": [
      "12",
      "10",
      "8",
      "15"
    ],
    "correct": "4"
  },
  {
    "question": "Find the smallest number which when divided by 8, 15 or 7 leaves a remainder 6 in each case.",
    "options": [
      "651",
      "483",
      "397",
      "846"
    ],
    "correct": "846"
  },
  {
    "question": "Find the remainder when 4^1012 is divided by 7.",
    "options": [
      "4",
      "9",
      "10",
      "11"
    ],
    "correct": "4"
  },
  {
    "question": "What will be the remainder when we divide ((27)^32 + 29) by 28?",
    "options": [
      "1",
      "0",
      "3",
      "2"
    ],
    "correct": "2"
  },
  {
    "question": "Which of the following is the unit digit of the remainder of 3^199 / 197?",
    "options": [
      "1",
      "7",
      "5",
      "3"
    ],
    "correct": "5"
  },
  {
    "question": "Summation of 4A3 and 984 is equal to 13B7 and if 13B7 is divisible by 11 then find 3A + 4B.",
    "options": [
      "29",
      "39",
      "49",
      "NOT"
    ],
    "correct": "39"
  },
  {
    "question": "Find the number of zeroes at the end of the product of the expression (15^2 × 12 × 50 × 4^2)?",
    "options": [
      "12",
      "10",
      "8",
      "15"
    ],
    "correct": "4"
  },
  {
    "question": "4851A53B is divisible by 9 and B is an even number, then find the sum of all the values of A",
    "options": [
      "21",
      "19",
      "20",
      "18"
    ],
    "correct": "20"
  },
  {
    "question": "Find the total number of factors of 415800 except 1 and itself?",
    "options": [
      "194",
      "192",
      "190",
      "196"
    ],
    "correct": "190"
  },
  {
    "question": "How many trailing zeros are there in 250! - 100!",
    "options": [
      "24",
      "31",
      "62",
      "100"
    ],
    "correct": "24"
  },
  {
    "question": "The product of two positive integers is 4320 and their HCF is 12. How many ordered pairs satisfy this condition ?",
    "options": [
      "8",
      "2",
      "3",
      "6"
    ],
    "correct": "8"
  },
  {
    "question": "Find the number of perfect square factors and sum of perfect square factors of 1440?",
    "options": [
      "6, 105",
      "8, 210",
      "4, 105",
      "6, 210"
    ],
    "correct": "6, 105"
  },
  {
    "question": "What is the smallest positive integer that should be added to 5^20 + 3^15 to make it divisible by 11 ?",
    "options": [
      "1",
      "3",
      "5",
      "9"
    ],
    "correct": "5"
  },
  {
    "question": "The smallest positive integer that must be added to 985437 so that it becomes divisible by both 8 and 9 is?",
    "options": [
      "3",
      "6",
      "9",
      "27"
    ],
    "correct": "27"
  },
  {
    "question": "What is the maximum power 3 which can divide 49!",
    "options": [
      "25",
      "27",
      "22",
      "28"
    ],
    "correct": "22"
  },
  {
    "question": "When n is divided by 4, the remainder is 3. The remainder when 2n is divided by 4 is",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "correct": "2"
  },
  {
    "question": "3^41 + 3^42 + 3^43 + 3^44 + 3^45 is divisible by",
    "options": [
      "11",
      "17",
      "19",
      "13"
    ],
    "correct": "11"
  },
  {
    "question": "Find the remainder when 1×2 + 2×5 + 3×10 + 4×17 + ...... + 25×626 is divisible by 4.",
    "options": [
      "2",
      "1",
      "5",
      "3"
    ],
    "correct": "1"
  },
  {
    "question": "An oil merchant has 3 varieties of oil of volumes 432, 594 and 702 respectively. The number of cans of equal size that would be required to fill the oil separately is.",
    "options": [
      "13, 15, 17",
      "8, 11, 13",
      "8, 13, 15",
      "6, 9, 11"
    ],
    "correct": "8, 11, 13"
  },
  {
    "question": "Which of the following is a perfect cube ?",
    "options": [
      "5832",
      "5328",
      "5928",
      "5238"
    ],
    "correct": "5832"
  },
  {
    "question": "Find the greatest value of b so that 30a68b (a > b) is divisible by 11.",
    "options": [
      "4",
      "9",
      "3",
      "6"
    ],
    "correct": "3"
  },
  {
    "question": "How many times 7 is written in numbers from 1 to 80 ?",
    "options": [
      "15",
      "16",
      "17",
      "18"
    ],
    "correct": "18"
  },
  {
    "question": "HCF of two numbers is xy and LCM is x^2 y^2. If one of its factors is xy², then find the other factor?",
    "options": [
      "xy",
      "xy²",
      "x²y",
      "y"
    ],
    "correct": "x²y"
  },
  {
    "question": "(523 × 647 × 701 × 576 × 852) ÷ 25, find remainder",
    "options": [
      "1",
      "24",
      "15",
      "12"
    ],
    "correct": "24"
  },
  {
    "question": "If X is the number of zeros of 2×4×6×8×..................×100 and y is the number of zeros of 1×2×3×4×................×100 then x : y is",
    "options": [
      "1: 2",
      "2: 1",
      "25: 6",
      "6: 25"
    ],
    "correct": "1: 2"
  },
  {
    "question": "What will be the remainder when 1! + 2! + 3! + ........ + 100! is divided by 10?",
    "options": [
      "5",
      "3",
      "0",
      "1"
    ],
    "correct": "3"
  },
  {
    "question": "Find the sum of number of factors and the number of odd factors of the number 1250?",
    "options": [
      "12",
      "10",
      "15",
      "20"
    ],
    "correct": "15"
  },
  {
    "question": "The HCF and LCM of two 2-digit numbers are 5 and 200 respectively. The numbers are ?",
    "options": [
      "(25, 40)",
      "(40, 96)",
      "(16, 40)",
      "none of the above"
    ],
    "correct": "(25, 40)"
  },
  {
    "question": "The smallest perfect square that is divisible by each of 6, 12 and 18 is",
    "options": [
      "49",
      "24",
      "12",
      "36"
    ],
    "correct": "36"
  },
  {
    "question": "Two numbers are in the ratio of 2: 3. If their LCM is 120. The smaller of the two number is:",
    "options": [
      "40",
      "60",
      "20",
      "80"
    ],
    "correct": "40"
  },
  {
    "question": "The HCF of x^6 - 1 and x^4 + 2x^3 - 2x - 1 is:",
    "options": [
      "x^2 + 1",
      "x - 1",
      "x^2 - 1",
      "x + 1"
    ],
    "correct": "x^2 - 1"
  },
  {
    "question": "If x is the remainder when 3^61284 is divided by 5 and y is the remainder when 4^96 is divided by 6, then what is the value of (2x - y) ?",
    "options": [
      "-4",
      "4",
      "-2",
      "2"
    ],
    "correct": "-2"
  },
  {
    "question": "Find the number of trailing zeros of 347! + 73! + 55!",
    "options": [
      "84",
      "13",
      "100",
      "16"
    ],
    "correct": "13"
  },
  {
    "question": "When a number is divided by 3, the remainder is 2. Again, when the quotient is divided by 7, the remainder is 5. What will be the remainder when the original number is divided by 21?",
    "options": [
      "14",
      "13",
      "17",
      "16"
    ],
    "correct": "17"
  },
  {
    "question": "Three men move from one place to another. Their steps are of length 63 cm, 70 cm and 77 cm, respectively. Minimum how much distance should be covered that all person can cover that distance in whole number of steps?",
    "options": [
      "9630",
      "9360",
      "6930",
      "6950"
    ],
    "correct": "6930"
  },
  {
    "question": "Find the last two digit of 42^166?",
    "options": [
      "34",
      "44",
      "54",
      "64"
    ],
    "correct": "44"
  },
  {
    "question": "Find the last non-zero digit of 96!",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correct": "8"
  },
  {
    "question": "Which of the following pairs of numbers are co-prime ?",
    "options": [
      "6 and 15",
      "8 and 12",
      "5 and 9",
      "14 and 35"
    ],
    "correct": "5 and 9"
  },
  {
    "question": "How many perfect cube factors does 1440?",
    "options": [
      "3",
      "4",
      "6",
      "2"
    ],
    "correct": "4"
  },
  {
    "question": "Which of the following number is perfectly divisible by 11?",
    "options": [
      "108614",
      "108441",
      "106781",
      "2171"
    ],
    "correct": "106781"
  },
  {
    "question": "Which of the following number is perfectly divisible by 7?",
    "options": [
      "10658",
      "10934",
      "10945",
      "10126"
    ],
    "correct": "10934"
  },
  {
    "question": "The numbers 2604, 1020 and 4812 when divided by a number N give the same remainder of 12. Find the highest such number N.",
    "options": [
      "48",
      "42",
      "35",
      "37"
    ],
    "correct": "48"
  },
  {
    "question": "Find the least number which when divided by 5,9,11 leaves a remainder of 3, but when divided by 9 leaves no remainder.",
    "options": [
      "375",
      "121",
      "333",
      "472"
    ],
    "correct": "333"
  },
  {
    "question": "Two numbers are in the ratio 3: 5, and their HCF is 8. Find the numbers.",
    "options": [
      "24 AND 40",
      "24 AND 32",
      "24 AND 48",
      "24 AND 72"
    ],
    "correct": "24 AND 40"
  },
  {
    "question": "Find the HCF of [expression missing in PDF]",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correct": "A"
  },
  {
    "question": "Find the unit digit of [expression missing in PDF]",
    "options": [
      "9",
      "7",
      "1",
      "8"
    ],
    "correct": "9"
  },
  {
    "question": "Find the unit digits of [expression missing in PDF]",
    "options": [
      "4",
      "3",
      "5",
      "7"
    ],
    "correct": "4"
  },
  {
    "question": "Find the unit digit of [expression missing in PDF]",
    "options": [
      "6",
      "0",
      "8",
      "9"
    ],
    "correct": "6"
  },
  {
    "question": "Find the unit digits of [expression missing in PDF]",
    "options": [
      "3",
      "7",
      "9",
      "1"
    ],
    "correct": "3"
  },
  {
    "question": "Find the unit digits of [expression missing in PDF]",
    "options": [
      "6",
      "5",
      "3",
      "0"
    ],
    "correct": "6"
  },
  {
    "question": "Which of the following number is perfectly divisible by 8?",
    "options": [
      "8935",
      "10176",
      "6360",
      "89041"
    ],
    "correct": "10176"
  },
  {
    "question": "How many trailing zeros are there in 274!?",
    "options": [
      "63",
      "56",
      "65",
      "66"
    ],
    "correct": "66"
  },
  {
    "question": "What is the last non zero digit of 15!?",
    "options": [
      "6",
      "8",
      "3",
      "0"
    ],
    "correct": "8"
  },
  {
    "question": "How many trailing zeros are there in 100!?",
    "options": [
      "52",
      "27",
      "24",
      "72"
    ],
    "correct": "24"
  },
  {
    "question": "What is the last non zero digit of 142!?",
    "options": [
      "8",
      "6",
      "3",
      "1"
    ],
    "correct": "8"
  },
  {
    "question": "How many prime factors are there in 1500?",
    "options": [
      "2",
      "6",
      "3",
      "7"
    ],
    "correct": "6"
  },
  {
    "question": "What are the number of prime factors of 5432?",
    "options": [
      "2",
      "6",
      "3",
      "5"
    ],
    "correct": "5"
  },
  {
    "question": "How many factors of [expression missing in PDF] are perfect squares?",
    "options": [
      "36",
      "42",
      "63",
      "82"
    ],
    "correct": "36"
  },
  {
    "question": "How many factors of 1080 are perfect squares?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correct": "4"
  },
  {
    "question": "How many factors of [expression missing in PDF] are even numbers?",
    "options": [
      "1122",
      "1843",
      "1762",
      "1183"
    ],
    "correct": "1183"
  },
  {
    "question": "Find the unit place: 1 + 2^2 + 3^3 + 4^4 + 5^5 + 6^6",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correct": "9"
  },
  {
    "question": "Which number should be subtracted from 876905 so that it can be divisible by 8?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": "1"
  },
  {
    "question": "A number when divided by the sum of 625 and 515 gives a quotient that is 5 times the difference between 625 and 515 and remainder as zero. What is the number?",
    "options": [
      "632500",
      "627000",
      "617500",
      "642000"
    ],
    "correct": "627000"
  },
  {
    "question": "What is the smallest number that should be divided by 10500 to make it a perfect cube?",
    "options": [
      "4",
      "84",
      "12",
      "21"
    ],
    "correct": "84"
  },
  {
    "question": "If an = K is divisible by 2, 5 and 13. What is the next largest number that is divisible by all the 3 given numbers?",
    "options": [
      "2K",
      "K + 13",
      "2k + 13",
      "2k + 65"
    ],
    "correct": "2K"
  },
  {
    "question": "Which of the following is a perfect square?",
    "options": [
      "12194061",
      "12194064",
      "12194051",
      "12194046"
    ],
    "correct": "12194064"
  },
  {
    "question": "Find the largest perfect square that is a factor of both 1080 and 792.",
    "options": [
      "16",
      "36",
      "64",
      "49"
    ],
    "correct": "36"
  },
  {
    "question": "What is the minimum number of square marbles required to tile a floor of length 5 metres 78 cm and width 3 metres 74 cm?",
    "options": [
      "176",
      "187",
      "540",
      "748"
    ],
    "correct": "187"
  },
  {
    "question": "Six bells commence tolling together and toll at intervals 2,4,6,8,10 and 12 seconds respectively. In 30 minutes how many times they toll together.",
    "options": [
      "4",
      "10",
      "15",
      "16"
    ],
    "correct": "16"
  },
  {
    "question": "Find the number of factors of (51)^12 × (29)^4 × (63)^3",
    "options": [
      "192",
      "17",
      "480",
      "540"
    ],
    "correct": "540"
  },
  {
    "question": "The sum of three numbers is 124. If the ratio between first and second be 4: 5 and that between second and third be 10: 13, then the second number is?",
    "options": [
      "36",
      "40",
      "52",
      "44"
    ],
    "correct": "40"
  },
  {
    "question": "What least number must be added to 2,500 so that the sum is exactly divisible by 12?",
    "options": [
      "4",
      "8",
      "6",
      "10"
    ],
    "correct": "8"
  },
  {
    "question": "What is the unit digit of 7^45?",
    "options": [
      "1",
      "3",
      "9",
      "7"
    ],
    "correct": "7"
  },
  {
    "question": "The HCF of two numbers is 12 and their LCM is 180. If one of the numbers is 36, what is the other number?",
    "options": [
      "48",
      "72",
      "60",
      "84"
    ],
    "correct": "60"
  },
  {
    "question": "What value of * makes the number 4*735 exactly divisible by 9?",
    "options": [
      "8",
      "6",
      "7",
      "9"
    ],
    "correct": "8"
  },
  {
    "question": "The sum of the digits of a two-digit number is 11. If the digits are reversed, the number increases by 27. What is the original number?",
    "options": [
      "29",
      "38",
      "56",
      "47"
    ],
    "correct": "47"
  },
  {
    "question": "In a two digit number, the position of its digit is interchanged and the resultant number is added to the original number. The resultant number will always be divisible by ?",
    "options": [
      "12",
      "11",
      "14",
      "15"
    ],
    "correct": "11"
  },
  {
    "question": "The sum of three numbers is 98. If the ratio between first and second be 2:3 and that between second and third be 5: 8, then the second number is?",
    "options": [
      "30",
      "20",
      "58",
      "48"
    ],
    "correct": "30"
  },
  {
    "question": "When a number is divided by 3, the remainder is 2. Again, when the quotient is divided by 7, the remainder is 5. What will be the remainder when the original number is divided by 21?",
    "options": [
      "14",
      "13",
      "17",
      "16"
    ],
    "correct": "17"
  },
  {
    "question": "The product of two positive numbers is 2500. If one number is four times the other, then the sum of the two numbers is:",
    "options": [
      "25",
      "125",
      "225",
      "250"
    ],
    "correct": "125"
  },
  {
    "question": "What is the smallest integer that is a multiple of 5, 8 and 15?",
    "options": [
      "600",
      "60",
      "40",
      "120"
    ],
    "correct": "120"
  },
  {
    "question": "92! will have how many zeroes following a non-zero digit?",
    "options": [
      "20",
      "21",
      "22",
      "23"
    ],
    "correct": "21"
  },
  {
    "question": "If the number x4441 is divisible by 11, what is the face value of x?",
    "options": [
      "5",
      "3",
      "2",
      "4"
    ],
    "correct": "5"
  },
  {
    "question": "The sum of the two numbers is 69 and their HCF and LCM are 3 and 378 respectively. Find the difference of the numbers.",
    "options": [
      "15",
      "18",
      "20",
      "16"
    ],
    "correct": "15"
  },
  {
    "question": "The number of factors of 3600 is:",
    "options": [
      "43",
      "45",
      "42",
      "44"
    ],
    "correct": "45"
  },
  {
    "question": "Find the unit digit in the product of (432)^241 × (27)^141.",
    "options": [
      "4",
      "2",
      "1",
      "3"
    ],
    "correct": "4"
  },
  {
    "question": "The traffic lights at the three different road crossings change after every 24 seconds, 48 seconds and 108 seconds respectively. If they all change simultaneously at 11:35:00 hours, then they will again change simultaneously at:",
    "options": [
      "11:36:48 hrs",
      "11:38:00 hrs",
      "11:42:12 hrs",
      "11:39:32 hrs"
    ],
    "correct": "11:42:12 hrs"
  },
  {
    "question": "Find the total number of factors of 415800 except 1 and itself?",
    "options": [
      "194",
      "192",
      "190",
      "196"
    ],
    "correct": "190"
  },
  {
    "question": "What is the smallest integer that is a multiple of 5, 8 and 15?",
    "options": [
      "600",
      "60",
      "40",
      "120"
    ],
    "correct": "120"
  },
  {
    "question": "92! will have how many zeroes following a non-zero digit?",
    "options": [
      "20",
      "21",
      "22",
      "23"
    ],
    "correct": "21"
  },
  {
    "question": "Find the remainder when 2^103 is divided by 96.",
    "options": [
      "16",
      "32",
      "48",
      "64"
    ],
    "correct": "32"
  },
  {
    "question": "What is the remainder when 123 × 124 × 125 is divided by 9?",
    "options": [
      "2",
      "3",
      "1",
      "0"
    ],
    "correct": "0"
  },
  {
    "question": "What is the remainder when 12345678910111213...515253 is divided by 16?",
    "options": [
      "5",
      "9",
      "13",
      "15"
    ],
    "correct": "13"
  },
  {
    "question": "Find the remainder when 10! is divided by 11.",
    "options": [
      "1",
      "10",
      "8",
      "9"
    ],
    "correct": "10"
  }
];