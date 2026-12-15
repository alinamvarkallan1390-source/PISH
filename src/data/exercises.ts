import type { Exercise, ExerciseFile, ExerciseTestCase, ExerciseHint } from "@/lib/types";

function createFile(id: string, name: string, language: string, content: string, isMain = false): ExerciseFile {
  return { id, name, language, content, isMain };
}

function createTestCase(id: string, input: string, expectedOutput: string, description?: string): ExerciseTestCase {
  return { id, input, expectedOutput, description };
}

function createHint(id: string, content: string, order: number): ExerciseHint {
  return { id, content, order };
}

export const SAMPLE_EXERCISES: Exercise[] = [
  {
    id: "1",
    slug: "hello-world-html",
    title: "ساخت اولین صفحه HTML",
    description: "یاد بگیرید چگونه یک صفحه HTML ساده با عنوان و پاراگراف بسازید.",
    instructions: "یک فایل HTML ایجاد کنید که شامل یک عنوان h1 و یک پاراگراف p باشد.",
    language: "html",
    difficulty: "beginner",
    category: "web-development",
    tags: ["html", "مبتدی", "وب"],
    files: [
      createFile("f1", "index.html", "html", `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>صفحه من</title>
</head>
<body>
    <h1>سلام دنیا!</h1>
    <p>این اولین صفحه HTML من است.</p>
</body>
</html>`, true),
    ],
    expectedOutput: "سلام دنیا!\nاین اولین صفحه HTML من است.",
    previewMode: "live",
    testCases: [
      createTestCase("tc1", "", "سلام دنیا!", "بررسی وجود عنوان"),
    ],
    hints: [
      createHint("h1", "از تگ h1 برای عنوان استفاده کنید.", 1),
      createHint("h2", "از تگ p برای پاراگراف استفاده کنید.", 2),
    ],
    explanation: "HTML زبان نشانه‌گذاری برای ساخت صفحات وب است. تگ h1 برای عناوین اصلی و تگ p برای پاراگراف‌ها استفاده می‌شود.",
    referenceLinks: [
      { title: "مستندات HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    ],
    isPublished: true,
    isCompleted: false,
    createdAt: "2026-12-15T10:00:00Z",
    updatedAt: "2026-12-15T10:00:00Z",
    order: 1,
  },
  {
    id: "2",
    slug: "css-flexbox-center",
    title: "مرکزچین کردن با Flexbox",
    description: "یاد بگیرید چگونه عناصر را در CSS با Flexbox مرکزچین کنید.",
    instructions: "یک div ایجاد کنید و با استفاده از Flexbox محتوای آن را در مرکز قرار دهید.",
    language: "css",
    difficulty: "beginner",
    category: "frontend",
    tags: ["css", "flexbox", "مبتدی"],
    files: [
      createFile("f1", "style.css", "css", `.container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background: #1a1a1a;
}

.content {
    color: white;
    font-size: 2rem;
}`, true),
      createFile("f2", "index.html", "html", `<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="content">مرکزچین شده!</div>
    </div>
</body>
</html>`),
    ],
    expectedOutput: "مرکزچین شده!",
    previewMode: "live",
    testCases: [],
    hints: [createHint("h1", "از display: flex استفاده کنید.", 1)],
    explanation: "Flexbox یک مدل چیدمان CSS است که امکان توزیع فضای بین عناصر را فراهم می‌کند.",
    referenceLinks: [
      { title: "Flexbox Guide", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" },
    ],
    isPublished: true,
    isCompleted: true,
    createdAt: "2026-12-14T10:00:00Z",
    updatedAt: "2026-12-15T12:00:00Z",
    order: 2,
  },
  {
    id: "3",
    slug: "javascript-array-methods",
    title: "متدهای آرایه در جاوااسکریپت",
    description: "با متدهای map، filter و reduce در جاوااسکریپت آشنا شوید.",
    instructions: "از متدهای map و filter برای پردازش آرایه اعداد استفاده کنید.",
    language: "javascript",
    difficulty: "intermediate",
    category: "general-programming",
    tags: ["javascript", "آرایه", "متوسط"],
    files: [
      createFile("f1", "solution.js", "javascript", `const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// مربع عدد زوج‌ها
const evenSquares = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * n);

console.log("مربع اعداد زوج:", evenSquares);

// جمع اعداد
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("جمع اعداد:", sum);`, true),
    ],
    expectedOutput: "مربع اعداد زوج: [4, 16, 36, 64, 100]\nجمع اعداد: 55",
    previewMode: "live",
    testCases: [
      createTestCase("tc1", "[1,2,3,4,5]", "[4,16]", "فیلتر و مربع"),
    ],
    hints: [createHint("h1", "از filter برای حذف عناصر ناخواسته استفاده کنید.", 1)],
    explanation: "متدهای آرایه در جاوااسکریپت امکان پردازش تابعی آرایه‌ها را فراهم می‌کنند.",
    referenceLinks: [],
    isPublished: true,
    isCompleted: false,
    createdAt: "2026-12-13T10:00:00Z",
    updatedAt: "2026-12-14T10:00:00Z",
    order: 3,
  },
  {
    id: "4",
    slug: "python-fizzbuzz",
    title: "الگوریتم FizzBuzz در پایتون",
    description: "معروف‌ترین تمرین برنامه‌نویسی را در پایتون پیاده‌سازی کنید.",
    instructions: "اعداد ۱ تا ۱۵ را چاپ کنید. برای مضرب ۳ بنویسید Fizz، برای مضرب ۵ بنویسید Buzz و برای هر دو بنویسید FizzBuzz.",
    language: "python",
    difficulty: "beginner",
    category: "python",
    tags: ["python", "الگوریتم", "مبتدی"],
    files: [
      createFile("f1", "fizzbuzz.py", "python", `for i in range(1, 16):
    if i % 3 == 0 and i % 5 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`, true),
    ],
    expectedOutput: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
    previewMode: "static",
    testCases: [
      createTestCase("tc1", "1-15", "1\n2\nFizz\n...", "خروجی کامل"),
    ],
    hints: [createHint("h1", "از عملگر % برای بررسی مضرب استفاده کنید.", 1)],
    explanation: "FizzBuzz یک تمرین ساده برای یادگیری شرط‌ها و حلقه‌ها است.",
    referenceLinks: [],
    isPublished: true,
    isCompleted: true,
    createdAt: "2026-12-12T10:00:00Z",
    updatedAt: "2026-12-13T10:00:00Z",
    order: 4,
  },
  {
    id: "5",
    slug: "python-binary-search",
    title: "جستجوی دودویی در پایتون",
    description: "پیاده‌سازی الگوریتم جستجوی دودویی با پیچیدگی O(log n).",
    instructions: "تابعی بنویسید که یک آرایه مرتب و یک هدف بگیرد و ایندکس هدف را برگرداند.",
    language: "python",
    difficulty: "intermediate",
    category: "algorithms",
    tags: ["python", "الگوریتم", "جستجو"],
    files: [
      createFile("f1", "binary_search.py", "python", `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1

# تست
arr = [1, 3, 5, 7, 9, 11, 13]
target = 7
result = binary_search(arr, target)
print(f"ایندکس {target}: {result}")`, true),
    ],
    expectedOutput: "ایندکس 7: 3",
    previewMode: "static",
    testCases: [
      createTestCase("tc1", "[1,3,5,7,9], 7", "3", "جستجوی موفق"),
    ],
    hints: [createHint("h1", "هر بار فضای جستجو را نصف کنید.", 1)],
    explanation: "جستجوی دودویی با مرتب بودن آرایه کار می‌کند و در هر مرحله فضا را نصف می‌کند.",
    referenceLinks: [],
    isPublished: true,
    isCompleted: false,
    createdAt: "2026-12-11T10:00:00Z",
    updatedAt: "2026-12-12T10:00:00Z",
    order: 5,
  },
  {
    id: "6",
    slug: "typescript-interface",
    title: "اینترفیس‌ها در تایپ‌اسکریپت",
    description: "با تعریف اینترفیس و استفاده از آن در تایپ‌اسکریپت آشنا شوید.",
    instructions: "یک اینترفیس برای کاربر تعریف کنید و یک شیء از آن بسازید.",
    language: "typescript",
    difficulty: "intermediate",
    category: "general-programming",
    tags: ["typescript", "تایپ", "متوسط"],
    files: [
      createFile("f1", "user.ts", "typescript", `interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
}

const user: User = {
    id: 1,
    name: "علی",
    email: "ali@example.com",
    age: 25
};

console.log(\`کاربر: \${user.name} (\${user.email})\`);
console.log(\`سن: \${user.age ?? "نامشخص"}\`);`, true),
    ],
    expectedOutput: "کاربر: علی (ali@example.com)\nسن: 25",
    previewMode: "static",
    testCases: [],
    hints: [createHint("h1", "از interface برای تعریف ساختار داده استفاده کنید.", 1)],
    explanation: "اینترفیس در تایپ‌اسکریپت برای تعریف ساختار اشیاء استفاده می‌شود.",
    referenceLinks: [],
    isPublished: true,
    isCompleted: false,
    createdAt: "2026-12-10T10:00:00Z",
    updatedAt: "2026-12-11T10:00:00Z",
    order: 6,
  },
  {
    id: "7",
    slug: "c-sum-array",
    title: "جمع عناصر آرایه در C",
    description: "یک برنامه C بنویسید که عناصر یک آرایه را جمع کند.",
    instructions: "یک آرایه از اعداد صحیح تعریف کنید و جمع آن‌ها را چاپ کنید.",
    language: "c",
    difficulty: "beginner",
    category: "general-programming",
    tags: ["c", "آرایه", "مبتدی"],
    files: [
      createFile("f1", "sum.c", "c", `#include <stdio.h>

int main() {
    int arr[] = {1, 2, 3, 4, 5};
    int n = sizeof(arr) / sizeof(arr[0]);
    int sum = 0;
    
    for (int i = 0; i < n; i++) {
        sum += arr[i];
    }
    
    printf("جمع: %d\\n", sum);
    return 0;
}`, true),
    ],
    expectedOutput: "جمع: 15",
    previewMode: "unavailable",
    testCases: [],
    hints: [],
    explanation: "در زبان C، از حلقه for برای پیمایش آرایه و جمع عناصر استفاده می‌شود.",
    referenceLinks: [],
    isPublished: true,
    isCompleted: false,
    createdAt: "2026-12-09T10:00:00Z",
    updatedAt: "2026-12-10T10:00:00Z",
    order: 7,
  },
  {
    id: "8",
    slug: "sql-select-query",
    title: "کوئری SELECT در SQL",
    description: "یاد بگیرید چگونه با کوئری SELECT از داده‌ها استخراج کنید.",
    instructions: "یک کوئری بنویسید که نام و سن کاربران بالای ۳۰ سال را نشان دهد.",
    language: "sql",
    difficulty: "beginner",
    category: "backend",
    tags: ["sql", "query", "مبتدی"],
    files: [
      createFile("f1", "query.sql", "sql", `SELECT name, age
FROM users
WHERE age > 30
ORDER BY age DESC;`, true),
    ],
    expectedOutput: "name | age\n-----|-----\nAli  | 35\nSara | 42",
    previewMode: "static",
    testCases: [],
    hints: [createHint("h1", "از WHERE برای فیلتر کردن استفاده کنید.", 1)],
    explanation: "دستور SELECT برای استخراج داده از جداول استفاده می‌شود.",
    referenceLinks: [],
    isPublished: true,
    isCompleted: false,
    createdAt: "2026-12-08T10:00:00Z",
    updatedAt: "2026-12-09T10:00:00Z",
    order: 8,
  },
  {
    id: "9",
    slug: "cpp-hello-world",
    title: "اولین برنامه C++",
    description: "یک برنامه ساده C++ با خروجی متن بنویسید.",
    instructions: "با استفاده از cout یک متن چاپ کنید.",
    language: "cpp",
    difficulty: "beginner",
    category: "general-programming",
    tags: ["cpp", "مبتدی"],
    files: [
      createFile("f1", "main.cpp", "cpp", `#include <iostream>
using namespace std;

int main() {
    cout << "سلام از C++!" << endl;
    return 0;
}`, true),
    ],
    expectedOutput: "سلام از C++!",
    previewMode: "unavailable",
    testCases: [],
    hints: [],
    explanation: "C++ یک زبان برنامه‌نویسی قدرتمند با کارایی بالا است.",
    referenceLinks: [],
    isPublished: false,
    isCompleted: false,
    createdAt: "2026-12-07T10:00:00Z",
    updatedAt: "2026-12-08T10:00:00Z",
    order: 9,
  },
  {
    id: "10",
    slug: "javascript-dom-manipulation",
    title: "دستکاری DOM در جاوااسکریپت",
    description: "یاد بگیرید چگونه با جاوااسکریپت عناصر HTML را تغییر دهید.",
    instructions: "متن یک پاراگراف را با جاوااسکریپت تغییر دهید.",
    language: "javascript",
    difficulty: "intermediate",
    category: "frontend",
    tags: ["javascript", "dom", "متوسط"],
    files: [
      createFile("f1", "index.html", "html", `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>DOM</title>
</head>
<body>
    <p id="text">متن اولیه</p>
    <button onclick="changeText()">تغییر متن</button>
    
    <script>
    function changeText() {
        document.getElementById("text").textContent = "متن تغییر یافته!";
    }
    changeText();
    </script>
</body>
</html>`, true),
    ],
    expectedOutput: "متن تغییر یافته!",
    previewMode: "live",
    testCases: [],
    hints: [createHint("h1", "از getElementById برای دسترسی به عنصر استفاده کنید.", 1)],
    explanation: "DOM رابط بین کد HTML و محتوای صفحه است.",
    referenceLinks: [],
    isPublished: true,
    isCompleted: false,
    createdAt: "2026-12-06T10:00:00Z",
    updatedAt: "2026-12-07T10:00:00Z",
    order: 10,
  },
];

export function getExercises(): Exercise[] {
  return SAMPLE_EXERCISES.filter((e) => e.isPublished);
}

export function getExerciseBySlug(slug: string): Exercise | undefined {
  return SAMPLE_EXERCISES.find((e) => e.slug === slug && e.isPublished);
}

export function getDashboardData() {
  const published = getExercises();
  const completed = published.filter((e) => e.isCompleted).length;
  const inProgress = published.length - completed;
  const languages = [...new Set(published.map((e) => e.language))];
  
  const recentAdded = [...published]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);
    
  const recentUpdated = [...published]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  return {
    stats: {
      total: published.length,
      completed,
      inProgress,
      languages: languages.length,
    },
    recentAdded,
    recentUpdated,
    languages: languages.map((lang) => ({
      name: lang,
      count: published.filter((e) => e.language === lang).length,
    })),
  };
}