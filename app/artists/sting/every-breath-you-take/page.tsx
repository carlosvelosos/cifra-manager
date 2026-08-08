import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/sting/every-breath-you-take/

const cifra = `Sting - Every Breath You Take

<div class="kvMV">[Intro] <b data-chord-name="G#9" data-chord-index="0" data-chord-scope-id="inline-chord-0">G#9</b>  <b data-chord-name="E#9" data-chord-index="1" data-chord-scope-id="inline-chord-1">E#9</b>  <b data-chord-name="C#9" data-chord-index="2" data-chord-scope-id="inline-chord-2">C#9</b>  <b data-chord-name="D#9" data-chord-index="3" data-chord-scope-id="inline-chord-3">D#9</b>
</div><div class="kvMV">        <b data-chord-name="G#9" data-chord-index="4" data-chord-scope-id="inline-chord-4">G#9</b>  <b data-chord-name="E#9" data-chord-index="5" data-chord-scope-id="inline-chord-5">E#9</b>  <b data-chord-name="C#9" data-chord-index="6" data-chord-scope-id="inline-chord-6">C#9</b>  <b data-chord-name="D#9" data-chord-index="7" data-chord-scope-id="inline-chord-7">D#9</b>  <b data-chord-name="G#9" data-chord-index="8" data-chord-scope-id="inline-chord-8">G#9</b>

</div><div class="kvMV"><b data-chord-name="G#9" data-chord-index="9" data-chord-scope-id="inline-chord-9">G#9</b>
Every breath you take
</div><div class="kvMV">                   <b data-chord-name="E#9" data-chord-index="10" data-chord-scope-id="inline-chord-10">E#9</b>
And every move you make
</div><div class="kvMV">               <b data-chord-name="C#9" data-chord-index="11" data-chord-scope-id="inline-chord-11">C#9</b>                   <b data-chord-name="D#9" data-chord-index="12" data-chord-scope-id="inline-chord-12">D#9</b>
Every bond you break, every step you take
</div><div class="kvMV">                 <b data-chord-name="E#9" data-chord-index="13" data-chord-scope-id="inline-chord-13">E#9</b>
I&#x27;ll be watching you

</div><div class="kvMV">             <b data-chord-name="G#9" data-chord-index="14" data-chord-scope-id="inline-chord-14">G#9</b>
Every single day
</div><div class="kvMV">                   <b data-chord-name="E#9" data-chord-index="15" data-chord-scope-id="inline-chord-15">E#9</b>
And every word you say
</div><div class="kvMV">               <b data-chord-name="C#9" data-chord-index="16" data-chord-scope-id="inline-chord-16">C#9</b>                   <b data-chord-name="D#9" data-chord-index="17" data-chord-scope-id="inline-chord-17">D#9</b>
Every game you play, every night you stay
</div><div class="kvMV">                 <b data-chord-name="G#9" data-chord-index="18" data-chord-scope-id="inline-chord-18">G#9</b>
I&#x27;ll be watching you

</div><div class="kvMV">              <b data-chord-name="C#9" data-chord-index="19" data-chord-scope-id="inline-chord-19">C#9</b>
Oh, can&#x27;t you see
</div><div class="kvMV"><b data-chord-name="Badd6" data-chord-index="20" data-chord-scope-id="inline-chord-20">Badd6</b>         <b data-chord-name="G#9" data-chord-index="21" data-chord-scope-id="inline-chord-21">G#9</b>
You belong to me?
</div><div class="kvMV">                  <b data-chord-name="A#2" data-chord-index="22" data-chord-scope-id="inline-chord-22">A#2</b>
How my poor heart aches
</div><div class="kvMV">                    <b data-chord-name="D#9" data-chord-index="23" data-chord-scope-id="inline-chord-23">D#9</b>
With every step you take
</div><div class="kvMV">               <b data-chord-name="G#9" data-chord-index="24" data-chord-scope-id="inline-chord-24">G#9</b>
Every move you make
</div><div class="kvMV">              <b data-chord-name="E#9" data-chord-index="25" data-chord-scope-id="inline-chord-25">E#9</b>
Every vow you break
</div><div class="kvMV">                <b data-chord-name="C#9" data-chord-index="26" data-chord-scope-id="inline-chord-26">C#9</b>                   <b data-chord-name="D#9" data-chord-index="27" data-chord-scope-id="inline-chord-27">D#9</b>
Every smile you fake, every claim you stake
</div><div class="kvMV">                 <b data-chord-name="E#9" data-chord-index="28" data-chord-scope-id="inline-chord-28">E#9</b>
I&#x27;ll be watching you
</div><div class="kvMV"><b data-chord-name="E2" data-chord-index="29" data-chord-scope-id="inline-chord-29">E2</b>
Since you&#x27;ve gone I&#x27;ve been lost without a trace
</div><div class="kvMV"><b data-chord-name="F#2" data-chord-index="30" data-chord-scope-id="inline-chord-30">F#2</b>
I dream at night, I can only see your face
</div><div class="kvMV"><b data-chord-name="E2" data-chord-index="31" data-chord-scope-id="inline-chord-31">E2</b>
I look around, but it&#x27;s you I can&#x27;t replace
</div><div class="kvMV"><b data-chord-name="F#2" data-chord-index="32" data-chord-scope-id="inline-chord-32">F#2</b>
I feel so cold, and I long for your embrace
</div><div class="kvMV"> <b data-chord-name="E2" data-chord-index="33" data-chord-scope-id="inline-chord-33">E2</b>                        <b data-chord-name="G#9" data-chord-index="34" data-chord-scope-id="inline-chord-34">G#9</b>
I keep crying baby, baby please

</div><div class="kvMV">( <b data-chord-name="G#9" data-chord-index="35" data-chord-scope-id="inline-chord-35">G#9</b>  <b data-chord-name="E#9" data-chord-index="36" data-chord-scope-id="inline-chord-36">E#9</b>  <b data-chord-name="C#9" data-chord-index="37" data-chord-scope-id="inline-chord-37">C#9</b>  <b data-chord-name="D#9" data-chord-index="38" data-chord-scope-id="inline-chord-38">D#9</b> )
</div><div class="kvMV">( <b data-chord-name="G#9" data-chord-index="39" data-chord-scope-id="inline-chord-39">G#9</b>  <b data-chord-name="E#9" data-chord-index="40" data-chord-scope-id="inline-chord-40">E#9</b>  <b data-chord-name="C#9" data-chord-index="41" data-chord-scope-id="inline-chord-41">C#9</b>  <b data-chord-name="D#9" data-chord-index="42" data-chord-scope-id="inline-chord-42">D#9</b>  <b data-chord-name="G#9" data-chord-index="43" data-chord-scope-id="inline-chord-43">G#9</b> )

</div><div class="kvMV">              <b data-chord-name="C#9" data-chord-index="44" data-chord-scope-id="inline-chord-44">C#9</b>
Oh, can&#x27;t you see
</div><div class="kvMV"><b data-chord-name="Badd6" data-chord-index="45" data-chord-scope-id="inline-chord-45">Badd6</b>         <b data-chord-name="G#9" data-chord-index="46" data-chord-scope-id="inline-chord-46">G#9</b>
You belong to me?
</div><div class="kvMV">                  <b data-chord-name="A#2" data-chord-index="47" data-chord-scope-id="inline-chord-47">A#2</b>
How my poor heart aches
</div><div class="kvMV">                     <b data-chord-name="D#9" data-chord-index="48" data-chord-scope-id="inline-chord-48">D#9</b>
With every step you take
</div><div class="kvMV">               <b data-chord-name="G#9" data-chord-index="49" data-chord-scope-id="inline-chord-49">G#9</b>
Every move you make
</div><div class="kvMV">              <b data-chord-name="E#9" data-chord-index="50" data-chord-scope-id="inline-chord-50">E#9</b>
Every vow you break
</div><div class="kvMV">                <b data-chord-name="C#9" data-chord-index="51" data-chord-scope-id="inline-chord-51">C#9</b>                   <b data-chord-name="D#9" data-chord-index="52" data-chord-scope-id="inline-chord-52">D#9</b>
Every smile you fake, every claim you stake
</div><div class="kvMV">                 <b data-chord-name="E#9" data-chord-index="53" data-chord-scope-id="inline-chord-53">E#9</b>
I&#x27;ll be watching you
</div><div class="kvMV">               <b data-chord-name="C#9" data-chord-index="54" data-chord-scope-id="inline-chord-54">C#9</b>                  <b data-chord-name="D#9" data-chord-index="55" data-chord-scope-id="inline-chord-55">D#9</b>
Every move you make, every step you take
</div><div class="kvMV">                 <b data-chord-name="E#9" data-chord-index="56" data-chord-scope-id="inline-chord-56">E#9</b>
I&#x27;ll be watching you
</div><div class="kvMV">                 <b data-chord-name="G#9" data-chord-index="57" data-chord-scope-id="inline-chord-57">G#9</b>
I&#x27;ll be watching you

</div><div class="kvMV"><b data-chord-name="G#9" data-chord-index="58" data-chord-scope-id="inline-chord-58">G#9</b>
Every breath you take
</div><div class="kvMV">                   <b data-chord-name="E#9" data-chord-index="59" data-chord-scope-id="inline-chord-59">E#9</b>
And every move you make
</div><div class="kvMV">               <b data-chord-name="C#9" data-chord-index="60" data-chord-scope-id="inline-chord-60">C#9</b>
Every bond you break
</div><div class="kvMV">                 <b data-chord-name="G#9" data-chord-index="61" data-chord-scope-id="inline-chord-61">G#9</b>
I&#x27;ll be watching you

Every single day
</div><div class="kvMV">                   <b data-chord-name="E#9" data-chord-index="62" data-chord-scope-id="inline-chord-62">E#9</b>
And every word you say
</div><div class="kvMV">               <b data-chord-name="C#9" data-chord-index="63" data-chord-scope-id="inline-chord-63">C#9</b>
Every game you play
</div><div class="kvMV">                 <b data-chord-name="G#9" data-chord-index="64" data-chord-scope-id="inline-chord-64">G#9</b>
I&#x27;ll be watching you

</div><div class="kvMV">               <b data-chord-name="G#9" data-chord-index="65" data-chord-scope-id="inline-chord-65">G#9</b>
Every move you make
</div><div class="kvMV">              <b data-chord-name="E#9" data-chord-index="66" data-chord-scope-id="inline-chord-66">E#9</b>
Every vow you break
</div><div class="kvMV">                <b data-chord-name="C#9" data-chord-index="67" data-chord-scope-id="inline-chord-67">C#9</b>
Every smile you fake
</div><div class="kvMV">                 <b data-chord-name="G#9" data-chord-index="68" data-chord-scope-id="inline-chord-68">G#9</b>
I&#x27;ll be watching you

Every single day
</div><div class="kvMV">                   <b data-chord-name="E#9" data-chord-index="69" data-chord-scope-id="inline-chord-69">E#9</b>
And every word you say
</div><div class="kvMV">               <b data-chord-name="C#9" data-chord-index="70" data-chord-scope-id="inline-chord-70">C#9</b>
Every game you play
</div><div class="kvMV">                 <b data-chord-name="G#9" data-chord-index="71" data-chord-scope-id="inline-chord-71">G#9</b>
I&#x27;ll be watching you

</div><div class="kvMV"><b data-chord-name="G#9" data-chord-index="72" data-chord-scope-id="inline-chord-72">G#9</b>
Every breath you take
</div><div class="kvMV">               <b data-chord-name="E#9" data-chord-index="73" data-chord-scope-id="inline-chord-73">E#9</b>
Every move you make
</div><div class="kvMV">                <b data-chord-name="D#9" data-chord-index="74" data-chord-scope-id="inline-chord-74">D#9</b>
Every smile you fake
</div><div class="kvMV">                 <b data-chord-name="G#9" data-chord-index="75" data-chord-scope-id="inline-chord-75">G#9</b>
I&#x27;ll be watching you
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function EveryBreathYouTakePage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/sting/every-breath-you-take/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="sting"
        songSlug="every-breath-you-take"
      />
      <FloatingMenu />
    </>
  );
}
