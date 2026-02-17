/**
 * Calculator（迷你計算機）— 用 Stack 實作 Undo
 *
 * 這台計算機的核心就是一個 Stack！
 *
 * undoStack：記錄每一步操作（add 或 subtract）
 *
 * 運作邏輯：
 * - add / subtract → 改變 value，把操作 push 進 undoStack
 * - undo → 從 undoStack pop 出最後一步，還原上一步
 */

export function createCalculator() {
	let value = 0
	const undoStack = []
	const ADD = 'add';
	const SUBTRACT = 'subtract';

	return {
		add(n) {
			const amount = Number(n);

			if (amount && !isNaN(amount)) {
				value += amount;
				undoStack.push({ type: ADD, amount });
			}
		},

		subtract(n) {
			const amount = Number(n);

			if (amount && !isNaN(amount)) {
				value -= amount;
				undoStack.push({ type: SUBTRACT, amount });
			}
		},

		getValue() {
			return value
		},

		undo() {
			if (undoStack.length <= 0) return;

			const { type, amount } = undoStack.pop();

			switch (type) {
				case ADD:
					value -= amount;
					break;

				case SUBTRACT:
					value += amount;
					break;

				default:
					break;
			}
		},

		getUndoCount() {
			return undoStack.length
		},
	}
}
