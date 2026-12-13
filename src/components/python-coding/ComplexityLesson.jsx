
import { ArrowLeft, ArrowRight, BookOpen, Lightbulb } from "lucide-react";

export default function ComplexityLesson({
  onBack,
  onStartArrays,
}) {
  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
      >
        <ArrowLeft size={16} />
        Back to DSA topics
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
          <BookOpen size={17} />
          DSA FUNDAMENTALS · INTRODUCTION
        </div>

        <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
          Time & Space Complexity
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-600">
          Before solving DSA problems, you need to understand how
          efficiently your code runs. Complexity helps us estimate
          how an algorithm behaves as the input size grows.
        </p>

        <div className="mt-7 space-y-7">
          <section>
            <h2 className="text-lg font-bold text-slate-900">
              1. What is Time Complexity?
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Time complexity describes how the number of operations
              performed by an algorithm grows with the size of its
              input. We don't measure actual seconds; we study how
              the work increases as the input gets larger.
            </p>

            <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-emerald-300">
              <code>{`numbers = [1, 2, 3, 4, 5]

print(numbers[0])`}</code>
            </pre>

            <p className="mt-2 text-sm text-slate-600">
              Accessing an element by index takes approximately the
              same amount of work regardless of the array size.
              This is <strong>O(1)</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              2. What is Space Complexity?
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Space complexity describes how much additional memory
              an algorithm needs as the input grows. This includes
              variables, data structures and extra storage used
              during execution.
            </p>

            <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-emerald-300">
              <code>{`def create_list(n):
    result = []

    for i in range(n):
        result.append(i)

    return result`}</code>
            </pre>

            <p className="mt-2 text-sm text-slate-600">
              The new list grows with n, so its auxiliary space
              complexity is <strong>O(n)</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              3. Understanding Big-O Notation
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Big-O notation describes the upper-bound growth rate
              of an algorithm. It helps compare algorithms without
              depending on a particular computer or programming
              language.
            </p>

            <div className="mt-4 space-y-3">
              {[
                {
                  name: "O(1) — Constant",
                  detail: "The number of operations stays approximately constant.",
                  example: "Accessing an array element by index."
                },
                {
                  name: "O(log n) — Logarithmic",
                  detail: "The problem size is reduced by a factor at each step.",
                  example: "Binary search in a sorted array."
                },
                {
                  name: "O(n) — Linear",
                  detail: "The work grows proportionally with input size.",
                  example: "Traversing an array once."
                },
                {
                  name: "O(n log n) — Linearithmic",
                  detail: "The work grows slightly faster than linear.",
                  example: "Merge sort."
                },
                {
                  name: "O(n²) — Quadratic",
                  detail: "The work grows roughly with the square of input size.",
                  example: "Two nested loops over the same array."
                }
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <h3 className="font-bold text-violet-700">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {item.detail}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    Example: {item.example}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              4. See the difference in Python
            </h2>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Consider these two approaches to finding an element.
            </p>

            <div className="mt-4">
              <h3 className="font-semibold text-slate-800">
                Approach A — Linear Search: O(n)
              </h3>
              <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-emerald-300">
                <code>{`def search(arr, target):
    for num in arr:
        if num == target:
            return True
    return False`}</code>
              </pre>
              <p className="mt-2 text-sm text-slate-600">
                In the worst case, every element must be checked.
              </p>
            </div>

            <div className="mt-5">
              <h3 className="font-semibold text-slate-800">
                Approach B — Binary Search: O(log n)
              </h3>
              <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-emerald-300">
                <code>{`def binary_search(arr, target):
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return True
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return False`}</code>
              </pre>
              <p className="mt-2 text-sm text-slate-600">
                Each step eliminates half the remaining search
                space. The array must be sorted for this approach.
              </p>
            </div>
          </section>

          <section className="rounded-xl border border-amber-100 bg-amber-50 p-4">
            <h2 className="flex items-center gap-2 font-bold text-amber-900">
              <Lightbulb size={18} />
              Remember these rules
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-amber-800">
              <li>• Ignore constant factors: O(2n) becomes O(n).</li>
              <li>• Keep the fastest-growing term: O(n² + n) becomes O(n²).</li>
              <li>• Consecutive loops usually add their complexities.</li>
              <li>• Nested loops usually multiply their complexities.</li>
              <li>• Always consider the input size and the assumptions.</li>
            </ul>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <span className="text-xs text-slate-400">
              Introductory lesson · No completion tracking yet
            </span>

            <button
              onClick={onStartArrays}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Start Arrays
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
