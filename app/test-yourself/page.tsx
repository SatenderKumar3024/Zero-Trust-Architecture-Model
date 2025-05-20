"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, CheckCircle, XCircle, Trophy } from "lucide-react"
import ProgressTracker from "@/components/progress-tracker"

const quizQuestions = [
  {
    id: "q1",
    question: "What is the core principle of Zero Trust?",
    options: [
      { id: "a", text: "Trust but verify" },
      { id: "b", text: "Never trust, always verify" },
      { id: "c", text: "Trust everyone inside the network" },
      { id: "d", text: "Verify once, trust forever" },
    ],
    correctAnswer: "b",
    difficulty: "easy",
    explanation:
      "Zero Trust operates on the principle of 'never trust, always verify.' Every access request is treated as if it originates from an untrusted network, regardless of where it comes from or what resource it's accessing.",
  },
  {
    id: "q2",
    question: "Which of the following is NOT a component of Zero Trust Architecture?",
    options: [
      { id: "a", text: "Multi-factor authentication" },
      { id: "b", text: "Least privilege access" },
      { id: "c", text: "Perimeter-based security" },
      { id: "d", text: "Continuous monitoring" },
    ],
    correctAnswer: "c",
    difficulty: "easy",
    explanation:
      "Perimeter-based security is the traditional castle-and-moat approach that Zero Trust replaces. Zero Trust doesn't rely on network perimeters to determine trust.",
  },
  {
    id: "q3",
    question: "What does microsegmentation refer to in Zero Trust?",
    options: [
      { id: "a", text: "Breaking down user permissions into tiny parts" },
      { id: "b", text: "Dividing the network into secure zones to limit lateral movement" },
      { id: "c", text: "Using small security devices throughout the network" },
      { id: "d", text: "Analyzing network traffic at the packet level" },
    ],
    correctAnswer: "b",
    difficulty: "medium",
    explanation:
      "Microsegmentation involves dividing the network into secure zones, with each requiring separate authorization. This limits an attacker's ability to move laterally through the network after gaining initial access.",
  },
  {
    id: "q4",
    question: "In a Zero Trust model, when should user authentication occur?",
    options: [
      { id: "a", text: "Only when logging into the network" },
      { id: "b", text: "Once per day" },
      { id: "c", text: "For every access request to resources" },
      { id: "d", text: "Only when accessing sensitive data" },
    ],
    correctAnswer: "c",
    difficulty: "medium",
    explanation:
      "Zero Trust requires authentication and authorization for every access request, not just when initially logging in. This continuous verification is a fundamental aspect of the model.",
  },
  {
    id: "q5",
    question: "Which organization published Special Publication 800-207 on Zero Trust Architecture?",
    options: [
      { id: "a", text: "ISO" },
      { id: "b", text: "NIST" },
      { id: "c", text: "OWASP" },
      { id: "d", text: "IEEE" },
    ],
    correctAnswer: "b",
    difficulty: "hard",
    explanation:
      "The National Institute of Standards and Technology (NIST) published Special Publication 800-207, which provides a comprehensive framework for Zero Trust Architecture.",
  },
  {
    id: "q6",
    question: "What is the Policy Engine (PE) responsible for in NIST's Zero Trust Architecture?",
    options: [
      { id: "a", text: "Encrypting all network traffic" },
      { id: "b", text: "Making and logging access decisions" },
      { id: "c", text: "Managing user credentials" },
      { id: "d", text: "Monitoring network performance" },
    ],
    correctAnswer: "b",
    difficulty: "hard",
    explanation:
      "The Policy Engine (PE) is the component that makes and logs access decisions based on enterprise policy and information from external sources like CDM systems and threat intelligence services.",
  },
  {
    id: "q7",
    question: "Which of these is an example of contextual attributes used in Zero Trust access decisions?",
    options: [
      { id: "a", text: "User's job title" },
      { id: "b", text: "Time of access, location, and device security posture" },
      { id: "c", text: "Length of employment" },
      { id: "d", text: "Department budget" },
    ],
    correctAnswer: "b",
    difficulty: "medium",
    explanation:
      "Zero Trust uses contextual attributes like time of access, location, device security posture, and behavioral patterns to make risk-based access decisions.",
  },
  {
    id: "q8",
    question: "What does 'least privilege access' mean in Zero Trust?",
    options: [
      { id: "a", text: "Only executives get access to sensitive data" },
      { id: "b", text: "Users get minimal access to perform their job functions" },
      { id: "c", text: "All privileges are equal across the organization" },
      { id: "d", text: "Privileges are assigned based on seniority" },
    ],
    correctAnswer: "b",
    difficulty: "easy",
    explanation:
      "Least privilege access means users are given only the minimum permissions necessary to perform their specific job functions, reducing the potential damage from compromised accounts.",
  },
  {
    id: "q9",
    question: "Which company implemented an early version of Zero Trust called 'BeyondCorp'?",
    options: [
      { id: "a", text: "Microsoft" },
      { id: "b", text: "Amazon" },
      { id: "c", text: "Google" },
      { id: "d", text: "Facebook" },
    ],
    correctAnswer: "c",
    difficulty: "hard",
    explanation:
      "Google developed and implemented BeyondCorp, an early Zero Trust security model, after experiencing sophisticated attacks in 2009 known as Operation Aurora.",
  },
  {
    id: "q10",
    question: "What is a key difference between Zero Trust and traditional VPN access?",
    options: [
      { id: "a", text: "Zero Trust is faster" },
      {
        id: "b",
        text: "VPNs provide access to the entire network, while Zero Trust limits access to specific applications",
      },
      { id: "c", text: "Zero Trust doesn't require authentication" },
      { id: "d", text: "VPNs are more expensive" },
    ],
    correctAnswer: "b",
    difficulty: "medium",
    explanation:
      "Traditional VPNs typically provide broad access to the network once authenticated, while Zero Trust limits access to only the specific applications and data a user needs, reducing the attack surface.",
  },
]

export default function TestYourselfPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [quizCompleted, setQuizCompleted] = useState(false)

  const currentQuestion = quizQuestions[currentQuestionIndex]
  const progress = (currentQuestionIndex / quizQuestions.length) * 100

  const handleAnswerSelect = (answerId: string) => {
    if (!isAnswerSubmitted) {
      setSelectedAnswer(answerId)
    }
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer) {
      setIsAnswerSubmitted(true)

      if (selectedAnswer === currentQuestion.correctAnswer) {
        setScore(score + 1)
      }
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setIsAnswerSubmitted(false)
    } else {
      setQuizCompleted(true)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setIsAnswerSubmitted(false)
    setScore(0)
    setQuizCompleted(false)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "text-green-500"
      case "medium":
        return "text-yellow-500"
      case "hard":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100

    if (percentage >= 90) {
      return "Excellent! You're a Zero Trust expert!"
    } else if (percentage >= 70) {
      return "Great job! You have a solid understanding of Zero Trust."
    } else if (percentage >= 50) {
      return "Good effort! You're on your way to understanding Zero Trust."
    } else {
      return "Keep learning! Zero Trust has a lot of concepts to master."
    }
  }

  return (
    <div className="container max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h1 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-6">
          Test Your <span className="text-neon-blue">Zero Trust</span> Knowledge
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Challenge yourself with this quiz to see how well you understand Zero Trust concepts.
        </p>
      </motion.div>

      <div className="mb-8">
        <ProgressTracker
          sections={["Introduction", "ZTAA Model", "4D Simulator", "Scenarios", "Quiz", "Resources"]}
          currentSection="Quiz"
        />
      </div>

      {!quizCompleted ? (
        <>
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">
                Question {currentQuestionIndex + 1} of {quizQuestions.length}
              </span>
              <span className={`font-medium ${getDifficultyColor(currentQuestion.difficulty)}`}>
                {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <Card className="bg-midnight border-neon-blue/30 mb-8">
            <CardHeader>
              <CardTitle className="font-space-grotesk text-xl text-white">{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedAnswer || ""} className="space-y-4">
                {currentQuestion.options.map((option) => (
                  <div
                    key={option.id}
                    className={`flex items-center space-x-2 p-3 rounded-lg border transition-all cursor-pointer ${
                      isAnswerSubmitted
                        ? option.id === currentQuestion.correctAnswer
                          ? "border-green-500 bg-green-900/20"
                          : selectedAnswer === option.id
                            ? "border-red-500 bg-red-900/20"
                            : "border-gray-700"
                        : selectedAnswer === option.id
                          ? "border-neon-blue bg-neon-blue/10"
                          : "border-gray-700 hover:border-gray-500"
                    }`}
                    onClick={() => handleAnswerSelect(option.id)}
                  >
                    <RadioGroupItem
                      value={option.id}
                      id={option.id}
                      disabled={isAnswerSubmitted}
                      className="text-neon-blue"
                    />
                    <Label
                      htmlFor={option.id}
                      className={`flex-1 cursor-pointer ${
                        isAnswerSubmitted && option.id === currentQuestion.correctAnswer
                          ? "text-green-500"
                          : isAnswerSubmitted && selectedAnswer === option.id
                            ? "text-red-500"
                            : "text-white"
                      }`}
                    >
                      {option.text}
                    </Label>

                    {isAnswerSubmitted && option.id === currentQuestion.correctAnswer && (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    )}

                    {isAnswerSubmitted &&
                      selectedAnswer === option.id &&
                      option.id !== currentQuestion.correctAnswer && <XCircle className="h-5 w-5 text-red-500" />}
                  </div>
                ))}
              </RadioGroup>

              <AnimatePresence>
                {isAnswerSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 p-4 bg-gray-900/50 border border-gray-700 rounded-lg"
                  >
                    <h4 className="font-semibold text-white mb-2">Explanation:</h4>
                    <p className="text-gray-300">{currentQuestion.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
            <CardFooter className="flex justify-between border-t border-gray-800 pt-6">
              <div className="text-gray-400">
                Score: {score}/{currentQuestionIndex + (isAnswerSubmitted ? 1 : 0)}
              </div>

              {!isAnswerSubmitted ? (
                <Button
                  onClick={handleSubmitAnswer}
                  disabled={!selectedAnswer}
                  className="bg-neon-blue hover:bg-neon-blue/80 text-midnight font-medium"
                >
                  Submit Answer
                </Button>
              ) : (
                <Button
                  onClick={handleNextQuestion}
                  className="bg-neon-blue hover:bg-neon-blue/80 text-midnight font-medium"
                >
                  {currentQuestionIndex < quizQuestions.length - 1 ? "Next Question" : "See Results"}
                </Button>
              )}
            </CardFooter>
          </Card>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-midnight border-neon-blue/30 mb-8">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4">
                <Trophy className="h-16 w-16 text-neon-blue" />
              </div>
              <CardTitle className="font-orbitron text-2xl text-white">Quiz Completed!</CardTitle>
              <CardDescription>
                You scored {score} out of {quizQuestions.length}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="mb-6">
                <div className="relative h-36 w-36 mx-auto">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-neon-blue">
                      {Math.round((score / quizQuestions.length) * 100)}%
                    </span>
                  </div>
                  <svg className="h-full w-full" viewBox="0 0 100 100">
                    <circle
                      className="text-gray-800 stroke-current"
                      strokeWidth="10"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                    ></circle>
                    <circle
                      className="text-neon-blue stroke-current"
                      strokeWidth="10"
                      strokeLinecap="round"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - score / quizQuestions.length)}`}
                      transform="rotate(-90 50 50)"
                    ></circle>
                  </svg>
                </div>
              </div>

              <p className="text-xl text-white mb-6">{getScoreMessage()}</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={restartQuiz}
                  variant="outline"
                  className="border-cyber-purple text-cyber-purple hover:bg-cyber-purple/10"
                >
                  Restart Quiz
                </Button>
                <Button asChild className="bg-neon-blue hover:bg-neon-blue/80 text-midnight font-medium">
                  <Link href="/resources">
                    Explore Resources
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
