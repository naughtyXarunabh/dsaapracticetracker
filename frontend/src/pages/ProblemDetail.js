import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Editor } from '@monaco-editor/react';
import { Play, Save, RotateCcw, Lightbulb, Clock, Users, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const ProblemDetail = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const initialLanguage = searchParams.get('lang') || 'python';

  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState(initialLanguage);
  const [code, setCode] = useState('');
  const [testResults, setTestResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  const languages = {
    c: {
      name: 'C',
      icon: '🔧',
      template: `#include <stdio.h>
#include <stdlib.h>

int main() {
    // Your code here
    return 0;
}`,
      extension: 'c'
    },
    cpp: {
      name: 'C++',
      icon: '⚡',
      template: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    // Your solution here
};

int main() {
    Solution solution;
    // Test your solution
    return 0;
}`,
      extension: 'cpp'
    },
    python: {
      name: 'Python',
      icon: '🐍',
      template: `class Solution:
    def solve(self):
        # Your solution here
        pass

# Test your solution
if __name__ == "__main__":
    solution = Solution()
    # Test cases
    pass`,
      extension: 'py'
    },
    java: {
      name: 'Java',
      icon: '☕',
      template: `public class Solution {
    public void solve() {
        // Your solution here
    }
    
    public static void main(String[] args) {
        Solution solution = new Solution();
        // Test your solution
    }
}`,
      extension: 'java'
    },
    javascript: {
      name: 'JavaScript',
      icon: '🟨',
      template: `/**
 * @param {any} input
 * @return {any}
 */
var solve = function(input) {
    // Your solution here
};

// Test your solution
console.log(solve());`,
      extension: 'js'
    },
    go: {
      name: 'Go',
      icon: '🔵',
      template: `package main

import "fmt"

func solve() {
    // Your solution here
}

func main() {
    solve()
}`,
      extension: 'go'
    },
    rust: {
      name: 'Rust',
      icon: '🦀',
      template: `fn solve() {
    // Your solution here
}

fn main() {
    solve();
}`,
      extension: 'rs'
    }
  };

  // Mock problem data
  const mockProblem = {
    id: 1,
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "Easy",
    category: "Arrays",
    description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "Because nums[1] + nums[2] == 6, we return [1, 2]."
      }
    ],
    constraints: [
      "2 ≤ nums.length ≤ 10⁴",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
      "-10⁹ ≤ target ≤ 10⁹",
      "Only one valid answer exists."
    ],
    hints: [
      "A really brute force way would be to search for all possible pairs of numbers but that would be too slow. Again, it's best to try out brute force solutions for just for completeness. It is from these brute force solutions that you can come up with optimizations.",
      "So, if we fix one of the numbers, say x, we have to scan the entire array to find the next number y which is value - x where value is the input parameter. Can we change our array somehow so that this search becomes faster?",
      "The second train of thought is, without changing the array, can we use additional space somehow? Like maybe a hash map to speed up the search?"
    ],
    companies: ["Google", "Amazon", "Microsoft", "Facebook", "Apple"],
    acceptanceRate: 85,
    submissions: 15420,
    solutions: {
      python: {
        code: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        hashmap = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in hashmap:
                return [hashmap[complement], i]
            hashmap[num] = i
        return []`,
        explanation: "We use a hash map to store the numbers we've seen and their indices. For each number, we check if its complement (target - current number) exists in the hash map.",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)"
      },
      cpp: {
        code: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> hashmap;
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (hashmap.find(complement) != hashmap.end()) {
                return {hashmap[complement], i};
            }
            hashmap[nums[i]] = i;
        }
        return {};
    }
};`,
        explanation: "Similar approach using unordered_map in C++. We iterate through the array and check if the complement exists.",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)"
      }
    }
  };

  useEffect(() => {
    // Simulate API call
    const fetchProblem = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProblem(mockProblem);
        setCode(languages[selectedLanguage].template);
      } catch (error) {
        toast.error('Failed to fetch problem');
      } finally {
        setLoading(false);
      }
    };

    fetchProblem();
  }, [slug]);

  useEffect(() => {
    if (problem) {
      setCode(languages[selectedLanguage].template);
    }
  }, [selectedLanguage, problem]);

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    try {
      // Simulate code execution
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock test results
      setTestResults({
        passed: 2,
        total: 3,
        testCases: [
          { input: '[2,7,11,15], 9', expected: '[0,1]', actual: '[0,1]', passed: true },
          { input: '[3,2,4], 6', expected: '[1,2]', actual: '[1,2]', passed: true },
          { input: '[3,3], 6', expected: '[0,1]', actual: '[0,1]', passed: false }
        ],
        runtime: '52 ms',
        memory: '14.2 MB'
      });
      
      toast.success('Code executed successfully!');
    } catch (error) {
      toast.error('Code execution failed');
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    setIsRunning(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Solution submitted successfully!');
    } catch (error) {
      toast.error('Submission failed');
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(languages[selectedLanguage].template);
    setTestResults(null);
    toast.info('Code reset to template');
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Problem not found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-screen">
        {/* Left Panel - Problem Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          {/* Problem Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {problem.title}
              </h1>
              <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getDifficultyColor(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <TrendingUp className="w-4 h-4" />
                <span>{problem.acceptanceRate}% Acceptance</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{problem.submissions.toLocaleString()} Submissions</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                  {problem.category}
                </span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {['description', 'hints', 'solution'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6 overflow-y-auto flex-1">
            {activeTab === 'description' && (
              <div className="space-y-6">
                <div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {problem.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Examples
                  </h3>
                  {problem.examples.map((example, index) => (
                    <div key={index} className="mb-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="mb-2">
                        <span className="font-semibold text-gray-900 dark:text-white">Input: </span>
                        <code className="text-sm bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">
                          {example.input}
                        </code>
                      </div>
                      <div className="mb-2">
                        <span className="font-semibold text-gray-900 dark:text-white">Output: </span>
                        <code className="text-sm bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">
                          {example.output}
                        </code>
                      </div>
                      {example.explanation && (
                        <div>
                          <span className="font-semibold text-gray-900 dark:text-white">Explanation: </span>
                          <span className="text-gray-700 dark:text-gray-300">{example.explanation}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Constraints
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                    {problem.constraints.map((constraint, index) => (
                      <li key={index}>{constraint}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Companies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {problem.companies.map((company) => (
                      <span
                        key={company}
                        className="px-3 py-1 text-sm font-medium text-blue-800 bg-blue-100 dark:text-blue-200 dark:bg-blue-900 rounded-full"
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'hints' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Hints
                </h3>
                {problem.hints.map((hint, index) => (
                  <div key={index} className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 rounded-r-lg">
                    <div className="flex items-start">
                      <Lightbulb className="w-5 h-5 text-yellow-500 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700 dark:text-gray-300">{hint}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'solution' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Solution
                </h3>
                {problem.solutions[selectedLanguage] ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                        Approach
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300 mb-4">
                        {problem.solutions[selectedLanguage].explanation}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-semibold text-gray-900 dark:text-white">Time Complexity: </span>
                          <code className="text-green-600 dark:text-green-400">
                            {problem.solutions[selectedLanguage].timeComplexity}
                          </code>
                        </div>
                        <div>
                          <span className="font-semibold text-gray-900 dark:text-white">Space Complexity: </span>
                          <code className="text-blue-600 dark:text-blue-400">
                            {problem.solutions[selectedLanguage].spaceComplexity}
                          </code>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gray-900 rounded-lg overflow-hidden">
                      <div className="p-3 bg-gray-800 border-b border-gray-700">
                        <span className="text-gray-300 text-sm font-medium">
                          {languages[selectedLanguage].name} Solution
                        </span>
                      </div>
                      <pre className="p-4 text-sm text-gray-300 overflow-x-auto">
                        <code>{problem.solutions[selectedLanguage].code}</code>
                      </pre>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-600 dark:text-gray-400">
                    Solution not available for {languages[selectedLanguage].name}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col">
          {/* Language Selector */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Code Editor
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {Object.entries(languages).map(([key, lang]) => (
                <button
                  key={key}
                  onClick={() => handleLanguageChange(key)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedLanguage === key
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <span>{lang.icon}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Code Editor */}
          <div className="flex-1 min-h-0">
            <Editor
              height="100%"
              language={selectedLanguage === 'cpp' ? 'cpp' : selectedLanguage}
              value={code}
              onChange={setCode}
              theme="vs-dark"
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                roundedSelection: false,
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                insertSpaces: true,
                wordWrap: 'on'
              }}
            />
          </div>

          {/* Test Results */}
          {testResults && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Test Results ({testResults.passed}/{testResults.total} passed)
                </h4>
                <div className="flex space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>Runtime: {testResults.runtime}</span>
                  <span>Memory: {testResults.memory}</span>
                </div>
              </div>
              
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {testResults.testCases.map((testCase, index) => (
                  <div
                    key={index}
                    className={`p-2 rounded text-sm ${
                      testCase.passed
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                    }`}
                  >
                    <div className="font-medium">Test Case {index + 1}: {testCase.passed ? 'PASSED' : 'FAILED'}</div>
                    <div>Input: {testCase.input}</div>
                    <div>Expected: {testCase.expected}</div>
                    <div>Actual: {testCase.actual}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <div className="flex space-x-3">
              <button
                onClick={handleRunCode}
                disabled={isRunning}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>{isRunning ? 'Running...' : 'Run Code'}</span>
              </button>
              
              <button
                onClick={handleSubmit}
                disabled={isRunning}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{isRunning ? 'Submitting...' : 'Submit'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemDetail;
