import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react'

/**
 * Hook to calculate true masonry layout using absolute positioning.
 * Supports dynamic item heights with ResizeObserver and window resizing.
 *
 * @param {Array} items - The list of items / keys to arrange.
 * @param {Object} options
 * @param {number} options.gap - Gutter gap in pixels between cards (default 16).
 * @param {number} options.maxColumns - Max number of columns (default 4).
 * @returns {Object} { containerRef, registerItemRef, layout: { height, positions } }
 */
export function useMasonry(items, { gap = 16, maxColumns = 4 } = {}) {
  const containerRef = useRef(null)
  const itemRefs = useRef(new Map())
  const itemsObserverRef = useRef(null)
  const [layout, setLayout] = useState({ height: 0, positions: [] })

  const registerItemRef = useCallback((id, el) => {
    if (el) {
      itemRefs.current.set(id, el)
      if (itemsObserverRef.current) {
        itemsObserverRef.current.observe(el)
      }
    } else {
      const prevEl = itemRefs.current.get(id)
      if (prevEl && itemsObserverRef.current) {
        itemsObserverRef.current.unobserve(prevEl)
      }
      itemRefs.current.delete(id)
    }
  }, [])

  const computeLayout = useCallback(() => {
    if (!containerRef.current || !items || items.length === 0) {
      setLayout({ height: 0, positions: [] })
      return
    }

    const containerWidth = containerRef.current.clientWidth
    if (containerWidth === 0) return

    // Determine column count based on container width and maxColumns
    let cols = 1
    if (containerWidth >= 1024 && maxColumns >= 4) {
      cols = 4
    } else if (containerWidth >= 768 && maxColumns >= 3) {
      cols = 3
    } else if (containerWidth >= 480 && maxColumns >= 2) {
      cols = 2
    }
    cols = Math.min(cols, maxColumns, items.length)

    // Calculate column width
    const totalGaps = (cols - 1) * gap
    const colWidth = Math.floor((containerWidth - totalGaps) / cols)

    const colHeights = new Array(cols).fill(0)
    const positions = []

    items.forEach((itemKey) => {
      // Find shortest column
      let minColIndex = 0
      let minHeight = colHeights[0]
      for (let i = 1; i < cols; i++) {
        if (colHeights[i] < minHeight) {
          minHeight = colHeights[i]
          minColIndex = i
        }
      }

      const left = minColIndex * (colWidth + gap)
      const top = minHeight

      const el = itemRefs.current.get(itemKey)
      const itemHeight = el ? el.offsetHeight || el.getBoundingClientRect().height : 90

      positions.push({
        id: itemKey,
        left,
        top,
        width: colWidth,
      })

      colHeights[minColIndex] += itemHeight + gap
    })

    const totalHeight = Math.max(...colHeights, 0)
    const finalHeight = totalHeight > 0 ? totalHeight - gap : 0

    setLayout({ height: finalHeight, positions, cols })
  }, [items, gap, maxColumns])

  useLayoutEffect(() => {
    computeLayout()
  }, [computeLayout])

  useEffect(() => {
    const handleResize = () => {
      computeLayout()
    }

    window.addEventListener('resize', handleResize)

    let containerObserver
    if (containerRef.current && window.ResizeObserver) {
      containerObserver = new ResizeObserver(() => {
        computeLayout()
      })
      containerObserver.observe(containerRef.current)
    }

    if (window.ResizeObserver) {
      itemsObserverRef.current = new ResizeObserver(() => {
        computeLayout()
      })
      itemRefs.current.forEach((el) => {
        if (el) itemsObserverRef.current.observe(el)
      })
    }

    // Run computeLayout once after initial mount and font loading
    const timer = setTimeout(() => {
      computeLayout()
    }, 50)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', handleResize)
      if (containerObserver) containerObserver.disconnect()
      if (itemsObserverRef.current) itemsObserverRef.current.disconnect()
    }
  }, [computeLayout, items])

  return { containerRef, registerItemRef, layout }
}
