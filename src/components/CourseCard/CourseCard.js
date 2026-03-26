'use client'

import {
    Box,
    Image,
    Text,
    Stack,
    Heading,
    Flex,
    useColorModeValue,
    Link as ChakraLink
} from '@chakra-ui/react';
import Link from 'next/link';

export default function CourseCard({ course, onClick }) {
    const cardContent = (
        <>
            <Box h={'160px'} bg={'gray.100'} mt={-3} mx={-3} mb={4} pos={'relative'}>
                <Image
                    src={course.thumbnail || 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80'}
                    alt={course.title}
                    objectFit={'cover'}
                    h="full"
                    w="full"
                />
            </Box>
            <Stack>
                <Heading
                    color={useColorModeValue('gray.700', 'white')}
                    fontSize={'md'}
                    fontFamily={'body'}
                    noOfLines={2}
                >
                    {course.title}
                </Heading>
                <Text color={'gray.500'} fontSize="sm">
                    {course.instructor || 'EduFlow Instructor'}
                </Text>
                <Flex align="center" gap={1}>
                    <Text fontWeight={800} color="brand.500" fontSize="sm">{course.rating || '4.5'}</Text>
                    <Text fontSize="xs" color="gray.400">({course.reviews || '1,200'})</Text>
                </Flex>
                <Text fontWeight={800} fontSize={'lg'}>
                    ${course.price}
                </Text>
            </Stack>
        </>
    );

    return (
        <Box
            maxW={'320px'}
            w={'full'}
            bg={useColorModeValue('white', 'gray.900')}
            boxShadow={'sm'}
            border="1px solid"
            borderColor="gray.200"
            rounded={'md'}
            p={3}
            overflow={'hidden'}
            transition="transform 0.2s"
            _hover={{ transform: 'translateY(-4px)', boxShadow: 'md' }}
            cursor="pointer"
            onClick={onClick ? (e) => { e.preventDefault(); onClick(course); } : undefined}
        >
            {onClick ? cardContent : (
                <Link href={`/courses/${course.id}`} passHref>
                    {cardContent}
                </Link>
            )}
        </Box>
    );
}
