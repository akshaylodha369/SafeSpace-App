export type ReviewCategory = 'harassment' | 'threat' | 'sexual_harassment' | 'scam_phishing' | 'impersonation' | 'ordinary_criticism' | 'banter_joke' | 'unclear';
export type ConcernLevel = 'Low' | 'Possible concern' | 'Higher concern' | 'Unclear';
export type ReviewInput = { text: string; languageHint?: 'English' | 'Hindi' | 'Hinglish' | 'Mixed' | 'Unknown'; contextNote?: string; sourcePlatform?: string };
export type ReviewResult = {
  schemaVersion: 1;
  category: ReviewCategory;
  concernLevel: ConcernLevel;
  reasons: string[];
  contextThatCouldChangeReading: string[];
  uncertainty: string;
  confidence: 'Low' | 'Moderate';
  suggestedNextSteps: string[];
  engine: { name: 'SafeSpace Basic Pattern Check'; version: '1.0.0' };
  textLeftDevice: false;
};
const scam = [/\botp\b/i, /one time password/i, /kyc.{0,20}(expire|block|update|verify)/i, /(upi|refund).{0,30}(pin|collect|receive)/i, /(lottery|prize|winner|cashback).{0,35}(claim|click|pay|fee)/i, /(urgent|immediately|within 24 hours).{0,50}(account|bank|kyc|payment)/i, /(install|download).{0,30}(apk|remote access|screen sharing)/i, /(password|pin).{0,25}(send|share|tell)/i, /your account.{0,30}(blocked|suspended|closed)/i, /unknown.{0,20}(payment|transfer)/i];
const threat = [/i will (hurt|harm|find|attack) you/i, /you will regret/i, /maar dunga|maar dungi|jaan se/i, /dekh lunga|dekh lungi/i, /ghar aa kar/i, /i know where you live/i, /threaten(ing|ed)? you/i];
const sexual = [/unwanted sexual/i, /sexual comments?/i, /asking for intimate/i, /send (me )?(private|intimate) photos?/i, /body comments?/i, /without consent.{0,25}(photo|touch|share)/i];
const impersonation = [/pretending to be me/i, /fake account.{0,30}(my name|my photo|me)/i, /someone made an account using my/i, /using my identity/i, /impersonat/i];
const harassment = [/keep messaging me after i said stop/i, /won't leave me alone/i, /targeting me every day/i, /everyone should mock/i, /you are worthless/i, /no one wants you/i, /go away forever/i, /baar baar message/i, /roz tang kar/i, /sabke saamne beizzat/i, /gandi baatein/i, /abuse me/i, /bully(ing)? me/i];
const criticism = [/your argument is unclear/i, /i disagree with your point/i, /this work needs improvement/i, /that was not helpful/i, /please explain your reasoning/i, /the design is confusing/i, /you made a mistake/i, /this is incorrect/i, /tumhari baat se sehmat nahi/i];
const banter = [/just kidding/i, /inside joke/i, /between friends/i, /we always joke/i, /lol|😂|🤣/i, /mazaak tha|mazak tha/i];
function clean(value:string){return value.normalize('NFKC').toLowerCase().replace(/[\u200B-\u200D\uFEFF]/g,'').replace(/(.)\1{3,}/g,'$1$1').replace(/[|!]/g,'i').replace(/\s+/g,' ').trim();}
function matches(text:string, patterns:RegExp[]){return patterns.filter(p=>p.test(text)).length;}
export function analyzeText(input:ReviewInput):ReviewResult {
  const text=clean(input.text||''); const context=clean(input.contextNote||'');
  if(!text) return result('unclear','Unclear',['There is no text to review.'],['Add the message or describe the interaction.'],'No conclusion can be made without content.','Low',['Add context or save a note.']);
  const signals = [
    {category:'threat' as const, count:matches(text,threat), level:'Higher concern' as const, reason:'The wording may communicate a threat or intimidation.'},
    {category:'sexual_harassment' as const, count:matches(text,sexual), level:'Higher concern' as const, reason:'The wording may describe an unwanted sexual request or comment.'},
    {category:'scam_phishing' as const, count:matches(text,scam), level:'Possible concern' as const, reason:'The message contains patterns often used in scams, credential requests or payment pressure.'},
    {category:'impersonation' as const, count:matches(text,impersonation), level:'Possible concern' as const, reason:'The wording may describe someone pretending to be another person.'},
    {category:'harassment' as const, count:matches(text,harassment), level:'Possible concern' as const, reason:'The wording may indicate targeted or repeated unwanted behaviour.'},
    {category:'ordinary_criticism' as const, count:matches(text,criticism), level:'Low' as const, reason:'The wording looks more like disagreement or feedback than a personal attack.'},
    {category:'banter_joke' as const, count:matches(text,banter), level:'Low' as const, reason:'The wording or supplied context may indicate joking or friendly banter.'}
  ].sort((a,b)=>b.count-a.count);
  const winner=signals[0];
  if(!winner || winner.count===0) return result('unclear','Unclear',['The basic pattern check did not find a reliable signal.'],['Tone, relationship, repetition, sarcasm and surrounding messages may change the meaning.'],'This offline check is limited and can miss indirect, coded or culturally specific language. It is not an AI model or a legal assessment.','Low',['If it feels uncomfortable, pause or mute the conversation.','Save the surrounding context if you may need it.','Talk with someone you trust if you feel unsafe.']);
  const isJokeContext=winner.category==='harassment' && (context.includes('friend')||context.includes('joke')||context.includes('mazaak'));
  if(isJokeContext) return result('unclear','Unclear',[winner.reason,'You noted that this may be a joke between friends.'],['Relationship, consent, tone and whether the behaviour continued after someone asked it to stop.'],'A text-only pattern cannot reliably distinguish a joke from unwanted behaviour.','Low',['Consider the wider conversation and how the people involved felt.','If someone asked for it to stop, respect that boundary.']);
  const level=winner.level;
  return result(winner.category,level,[winner.reason],['A single message may not show the full conversation. Sarcasm, local phrasing, quotation, role-play and friendly context can change the reading.'],'This is a basic offline pattern check, not a contextual AI review. It can be wrong and should not be treated as a finding of fact or law.',winner.count>1?'Moderate':'Low',['Read the surrounding conversation before deciding.','You can mute, block or use the platform reporting tools if that feels right.','Save relevant context if you may need a record.']);
}
function result(category:ReviewCategory,concernLevel:ConcernLevel,reasons:string[],contextThatCouldChangeReading:string[],uncertainty:string,confidence:'Low'|'Moderate',suggestedNextSteps:string[]):ReviewResult {
 return {schemaVersion:1,category,concernLevel,reasons,contextThatCouldChangeReading,uncertainty,confidence,suggestedNextSteps,engine:{name:'SafeSpace Basic Pattern Check',version:'1.0.0'},textLeftDevice:false};
}
export function checkSuspiciousMessage(text:string):{flags:string[];uncertainty:string;method:string} {
 const value=clean(text); const flags:string[]=[];
 if(/\botp\b|one time password|password|pin|cvv/i.test(value)) flags.push('It asks for an OTP, password, PIN or payment credential. Never share these in a message or call.');
 if(/urgent|immediately|within \d+ (minute|hour)|account.{0,20}(blocked|suspended)/i.test(value)) flags.push('It uses urgency or account-threat language to pressure a quick response.');
 if(/lottery|prize|winner|cashback|reward/i.test(value)) flags.push('It mentions a prize or reward that may be used to prompt a payment or click.');
 if(/upi|refund|collect request|qr code/i.test(value)) flags.push('It mentions a payment or UPI action. Receiving money does not require sharing your UPI PIN.');
 if(/apk|install this app|screen sharing|remote access/i.test(value)) flags.push('It asks you to install an app or enable remote access. Verify independently before doing anything.');
 if(/https?:\/\//i.test(value)) flags.push('A link is present. Check the exact domain independently; a familiar logo or name does not prove a site is genuine.');
 if(!flags.length) flags.push('No common scam pattern was detected. That does not prove the message or link is safe.');
 return {flags,uncertainty:'This offline checklist cannot verify a sender, website, bank or payment. Do not open unexpected links or share credentials.',method:'Offline red-flag checklist'};
}