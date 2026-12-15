import { describe, it, expect } from 'vitest'
import { createTask, toggleTask, removeTask, filterTasks, countRemaining } from './todo'

describe('createTask', () => {
  it('từ chối chuỗi rỗng hoặc chỉ có khoảng trắng (0 ký tự)', () => {
    expect(() => createTask('')).toThrow()
    expect(() => createTask('   ')).toThrow()
  })
  it('chấp nhận tên 1 ký tự', () => {
    expect(createTask(' a ').title).toBe('a')
  })
  it('chấp nhận tên đúng 100 ký tự', () => {
    expect(createTask('a'.repeat(100)).title).toHaveLength(100)
  })
  it('từ chối tên 101 ký tự', () => {
    expect(() => createTask('a'.repeat(101))).toThrow()
  })
})

describe('các thao tác danh sách', () => {
  const sample = [
    { id: '1', title: 'Việc 1', done: false },
    { id: '2', title: 'Việc 2', done: true },
  ]
  it('toggleTask đổi trạng thái hoàn thành', () => {
    expect(toggleTask(sample, '1')[0].done).toBe(true)
  })
  it('removeTask xóa đúng việc', () => {
    expect(removeTask(sample, '1')).toHaveLength(1)
  })
  it('filterTasks lọc đúng theo trạng thái và countRemaining đếm đúng', () => {
    expect(filterTasks(sample, 'active')).toHaveLength(1)
    expect(filterTasks(sample, 'done')).toHaveLength(1)
    expect(countRemaining(sample)).toBe(1)
  })
})