
class LRU {
  constructor(capacity) {
    this.capacity = Number(capacity);
    this.length = 0;
    this.map = new Map();
    this.head = null;
    this.tail = null;
  }

  #removeNode(node) {
    if (!node) return;

    if (node.prev) {
      node.prev.next = node.next;
    }

    if (node.next) {
      node.next.prev = node.prev;
    }

    if (node === this.head) {
      this.head = node.next;
    }

    if (node === this.tail) {
      this.tail = node.prev;
    }

    this.map.delete(node.key);
    this.length--;
  }

  get(key) {
    // To be implemented
    // 1. Check if key exists
  if (!this.map.has(key)) {
    return -1;
  }

  // 2. Get the node from Map
  const node = this.map.get(key);

  // 3. Remove node from its current position
  this.#removeNode(node);

  // 4. Move the same node to HEAD
  node.prev = null;
  node.next = this.head;

  if (this.head) {
    this.head.prev = node;
  }

  this.head = node;

  // 5. Return value
  return node.value;
  }

  put(key, value) {
    if (this.capacity <= 0) return;

    if (this.map.has(key)) {
      this.#removeNode(this.map.get(key));
    }

    if (this.length === this.capacity) {
      this.#removeNode(this.tail);
    }

    const node = {
      value,
      key,
      next: this.head,
      prev: null
    };

    if (this.head) {
      this.head.prev = node;
    }

    this.map.set(key, node);
    this.head = node;

    if (this.tail === null) {
      this.tail = node;
    }

    this.length++;
  }

  debug() {
    let current = this.head;
    const arr = [];

    while (current !== null) {
      arr.push(`[${current.key}: ${current.value}]`);
      current = current.next;
    }

    return arr.join(" <--> ");
  }
}

const cache = new LRU(3);

cache.put(1, 10);
cache.put(2, 20);
cache.put(3, 30);
cache.put(4, 40);

console.log(cache.debug());
