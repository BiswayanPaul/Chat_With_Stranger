class MatchMakingService {
  private waitingQueue: string[] = [];
  private partners = new Map<string, string>();

  addUser(socketId: string) {
    console.log("Queue before:", this.waitingQueue);

    // Drain stale/self entries before trying to match
    while (this.waitingQueue.length > 0) {
      const candidate = this.waitingQueue.shift()!;

      if (candidate === socketId) {
        // Skip self — this would be a self-match
        console.log(`Skipped self-match for ${socketId}`);
        continue;
      }

      // Valid candidate found
      this.partners.set(socketId, candidate);
      this.partners.set(candidate, socketId);
      console.log(`Matched ${socketId} with ${candidate}`);
      return candidate;
    }

    // No valid partner found — go to waiting queue
    this.waitingQueue.push(socketId);
    console.log(`Added ${socketId} to waiting queue`);
    return null;
  }

  getPartner(socketId: string) {
    return this.partners.get(socketId);
  }

  /**
   * Removes a user entirely (e.g. on disconnect).
   * Returns their partner so the caller can notify them.
   */
  removeUser(socketId: string) {
    // Remove from waiting queue if present
    this.waitingQueue = this.waitingQueue.filter((id) => id !== socketId);

    const partner = this.partners.get(socketId);
    if (partner) {
      this.partners.delete(socketId);
      this.partners.delete(partner);
    }

    return partner ?? null;
  }

  /**
   * Removes only the pair relationship (e.g. on NEXT).
   * Does NOT remove either user from the system.
   * Returns the old partner so the caller can re-queue them.
   */
  removePair(socketId: string) {
    const partner = this.partners.get(socketId);
    if (!partner) return null;

    this.partners.delete(socketId);
    this.partners.delete(partner);
    return partner;
  }

  getDebugState() {
    return {
      waitingQueue: this.waitingQueue,
      partners: Array.from(this.partners.entries()),
    };
  }
}

export const matchmaking = new MatchMakingService();
