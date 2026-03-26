'use client'

import {
    Box,
    Heading,
    Text,
    Stack,
    Button,
    VStack,
    RadioGroup,
    Radio,
    Progress,
    Flex,
    useColorModeValue,
} from '@chakra-ui/react';
import { useState } from 'react';
import { api } from '@/lib/api';
import { CheckCircleIcon, WarningIcon } from '@chakra-ui/icons';

export default function Quiz({ courseId, questions, onComplete }) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAnswer = (option) => {
        const newAnswers = [...answers];
        newAnswers[currentQuestion] = option;
        setAnswers(newAnswers);
    };

    const nextQuestion = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            submitQuiz();
        }
    };

    const submitQuiz = async () => {
        setLoading(true);
        try {
            const data = await api.post('/quiz/submit-quiz', {
                courseId,
                userAnswers: answers
            });
            setResult(data);
            if (onComplete) onComplete(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (result) {
        const isPassed = result.status === 'PASSED';
        return (
            <VStack spacing={8} p={10} bg="white" borderRadius="xl" boxShadow="xl" textAlign="center" w="full">
                <Box>
                    <Heading size="xl" mb={4}>Quiz Results</Heading>
                    <Flex
                        direction="column"
                        align="center"
                        justify="center"
                        border="4px solid"
                        borderColor={isPassed ? "green.400" : "red.400"}
                        borderRadius="full"
                        w="150px"
                        h="150px"
                        mx="auto"
                    >
                        <Text fontSize="4xl" fontWeight="bold">{result.score}</Text>
                        <Text fontSize="sm">{result.percentage}</Text>
                    </Flex>
                </Box>

                <VStack spacing={2}>
                    {isPassed ? <CheckCircleIcon w={10} h={10} color="green.400" /> : <WarningIcon w={10} h={10} color="red.400" />}
                    <Heading size="lg" color={isPassed ? "green.500" : "red.500"}>
                        {result.status}
                    </Heading>
                    <Text color="gray.600">{result.message}</Text>
                </VStack>

                <Stack direction="row" spacing={4}>
                    {isPassed && (
                        <Button colorScheme="purple" size="lg" onClick={() => window.location.href = '/profile'}>
                            Get Certificate
                        </Button>
                    )}
                    <Button variant="outline" size="lg" onClick={() => setResult(null)}>Try Again</Button>
                </Stack>
            </VStack>
        );
    }

    const q = questions[currentQuestion];

    return (
        <Box w="full" maxW="800px" mx="auto" p={8} bg="white" borderRadius="xl">
            <Stack spacing={6}>
                <Box>
                    <Text fontSize="sm" color="gray.500" mb={1} fontWeight="bold">Question {currentQuestion + 1} of {questions.length}</Text>
                    <Progress value={((currentQuestion + 1) / questions.length) * 100} size="xs" colorScheme="purple" borderRadius="full" />
                </Box>

                <Heading size="md" fontWeight="800">{q.question}</Heading>

                <RadioGroup onChange={handleAnswer} value={answers[currentQuestion]}>
                    <Stack spacing={4}>
                        {q.options.map((opt, idx) => (
                            <Box
                                key={idx}
                                p={4}
                                border="1px solid"
                                borderColor={answers[currentQuestion] === opt ? "brand.500" : "gray.200"}
                                bg={answers[currentQuestion] === opt ? "purple.50" : "transparent"}
                                borderRadius="lg"
                                cursor="pointer"
                                onClick={() => handleAnswer(opt)}
                                transition="all 0.2s"
                                _hover={{ borderColor: 'brand.500' }}
                            >
                                <Radio value={opt} colorScheme="purple" visibility="hidden" position="absolute">
                                    <Text fontWeight="600">{opt}</Text>
                                </Radio>
                                <Text fontWeight="600">{opt}</Text>
                            </Box>
                        ))}
                    </Stack>
                </RadioGroup>

                <Box pt={6} borderTop="1px solid" borderColor="gray.100">
                    <Button
                        colorScheme="purple"
                        size="lg"
                        w="full"
                        isDisabled={!answers[currentQuestion] || loading}
                        isLoading={loading}
                        onClick={nextQuestion}
                    >
                        {currentQuestion === questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
                    </Button>
                </Box>
            </Stack>
        </Box>
    );
}
