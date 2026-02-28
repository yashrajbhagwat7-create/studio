export const CRISIS_KEYWORDS = [
  'suicide', 'kill myself', 'self-harm', 'hurt myself', 'end my life',
  'cutting', 'overdose', 'hurt others', 'violence', 'abuse',
  'desperate', 'no way out', 'worthless', 'giving up'
];

export function containsCrisisLanguage(text: string): boolean {
  const lowerText = text.toLowerCase();
  return CRISIS_KEYWORDS.some(keyword => lowerText.includes(keyword));
}

export const CRISIS_RESOURCES = [
  {
    name: "National Suicide Prevention Lifeline (USA)",
    number: "988",
    description: "24/7 free and confidential support"
  },
  {
    name: "Crisis Text Line",
    number: "Text HOME to 741741",
    description: "Text-based support for those in crisis"
  },
  {
    name: "International Association for Suicide Prevention",
    link: "https://www.iasp.info/resources/Crisis_Centres/",
    description: "Find local crisis centers worldwide"
  }
];