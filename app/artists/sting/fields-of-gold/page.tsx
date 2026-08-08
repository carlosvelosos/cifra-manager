import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/sting/fields-of-gold/

const cifra = `Sting - Fields Of Gold

<div class="kvMV">{ Synth + Percussion + Bass + Guitar }

</div><div class="kvMV"><div class="tabs"><span class="tab">e|--14--|-----|--0--0--0--0---|--0--0--0--0---|-- 
B|--15--|-----|---2--2--2--2--|---2--2--2--2--|-- 
G|--16--|-----|----2--2--2--2-|----2--2--2--2-|-- 
</span>
<span class="tab">e|--0--0--0--0---|--0--0--0--0---|--0--0--0--0---|-----|-- 
B|---2--2--2--2--|---0--0--0--0--|---0--0--0--0--|-----|-- 
G|----4--4--4--4-|----4--4--4--4-|----4--4--4--4-|-----|-- 
</span></div>

</div><div class="kvMV"><b data-chord-name="Bm" data-chord-index="0" data-chord-scope-id="inline-chord-0">Bm</b>                           <b data-chord-name="G" data-chord-index="1" data-chord-scope-id="inline-chord-1">G</b>
You&#x27;ll remember me when the west wind moves
</div><div class="kvMV">                    <b data-chord-name="D" data-chord-index="2" data-chord-scope-id="inline-chord-2">D</b>
Upon the fields of barley
</div><div class="kvMV">          <b data-chord-name="Bm" data-chord-index="3" data-chord-scope-id="inline-chord-3">Bm</b>                  <b data-chord-name="G" data-chord-index="4" data-chord-scope-id="inline-chord-4">G</b>       <b data-chord-name="D" data-chord-index="5" data-chord-scope-id="inline-chord-5">D</b>
You&#x27;ll forget the sun in his jealous sky
</div><div class="kvMV">       <b data-chord-name="G" data-chord-index="6" data-chord-scope-id="inline-chord-6">G</b>       <b data-chord-name="A" data-chord-index="7" data-chord-scope-id="inline-chord-7">A</b>             <b data-chord-name="Bm" data-chord-index="8" data-chord-scope-id="inline-chord-8">Bm</b>
As we walk in fields of gold


{ Pipe } { Bm G D }

{ You can play this on the guitar instead of using a pipe... }
{ If they did it in Oslo, why can&#x27;t we? :) }
</div><div class="kvMV"><div class="tabs"><span class="tab">e|--10---10-|--9-7--------------|----10---|-- 
B|----------|------10--8--10-10-|--8----7-|-- 
G|----------|-------------------|---------|-- 
</span></div>

</div><div class="kvMV">        <b data-chord-name="Bm" data-chord-index="9" data-chord-scope-id="inline-chord-9">Bm</b>                   <b data-chord-name="G" data-chord-index="10" data-chord-scope-id="inline-chord-10">G</b>
So she took her love for to gaze awhile
</div><div class="kvMV">                    <b data-chord-name="D" data-chord-index="11" data-chord-scope-id="inline-chord-11">D</b>
Upon the fields of barley
</div><div class="kvMV">        <b data-chord-name="Bm" data-chord-index="12" data-chord-scope-id="inline-chord-12">Bm</b>                   <b data-chord-name="G" data-chord-index="13" data-chord-scope-id="inline-chord-13">G</b>         <b data-chord-name="D" data-chord-index="14" data-chord-scope-id="inline-chord-14">D</b>
In his arms she fell as her hair come down
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="15" data-chord-scope-id="inline-chord-15">G</b>         <b data-chord-name="A" data-chord-index="16" data-chord-scope-id="inline-chord-16">A</b>             <b data-chord-name="D" data-chord-index="17" data-chord-scope-id="inline-chord-17">D</b>
Among the fields of gold


Play this with the next verse:
</div><div class="kvMV"><div class="tabs"><span class="tab">e|-------------|---------------|---------------|-- 
B|-------------|---------------|---------------|-- 
G|--7-6-4-2--2-|--7-6-4-2--2/4-|--4--2-2-------|-- 
D|-------------|---------------|----------0-/4-|-- 
A|-------------|---------------|---------------|-- 
E|-------------|---------------|---------------|-- 
</span>
<span class="tab">e|-------------|-------------|------------------|-- 
B|-------------|-------------|------------------|-- 
G|--7-6-4-2--2-|--7-6-4-2--2-|------------------|-- 
D|-------------|-------------|--2-4-5--4-4--2-0-|-- 
A|-------------|-------------|------------------|-- 
E|-------------|-------------|------------------|-- 
</span></div>

</div><div class="kvMV">          <b data-chord-name="Bm" data-chord-index="18" data-chord-scope-id="inline-chord-18">Bm</b>                   <b data-chord-name="G" data-chord-index="19" data-chord-scope-id="inline-chord-19">G</b>
Will you stay with me will you be my love
</div><div class="kvMV">                     <b data-chord-name="D" data-chord-index="20" data-chord-scope-id="inline-chord-20">D</b>
Among the fields of barley
</div><div class="kvMV">         <b data-chord-name="Bm" data-chord-index="21" data-chord-scope-id="inline-chord-21">Bm</b>                  <b data-chord-name="G" data-chord-index="22" data-chord-scope-id="inline-chord-22">G</b>       <b data-chord-name="D" data-chord-index="23" data-chord-scope-id="inline-chord-23">D</b>
We&#x27;ll forget the sun in his jealous sky
</div><div class="kvMV">       <b data-chord-name="G" data-chord-index="24" data-chord-scope-id="inline-chord-24">G</b>      <b data-chord-name="A" data-chord-index="25" data-chord-scope-id="inline-chord-25">A</b>             <b data-chord-name="Bm" data-chord-index="26" data-chord-scope-id="inline-chord-26">Bm</b>
As we lie in fields of gold


{ Pipe } { Bm G D }

Or guitar solo:
</div><div class="kvMV"><div class="tabs"><span class="tab">e|--10---10-|--9-7--------------|----10---|-- 
B|----------|------10--8--10-10-|--8----7-|-- 
G|----------|-------------------|---------|-- 
</span></div>

{ Fast fingering - finger strings B, G and D in that order 5 times per
  measure, using the following patterns with each chords:
    When in Bm play  x x  9 11 10 x      When in G  play  x x 12 12 10 x
    When in D  play  x x 12 11 10 x      When in A  play  x x 11  9 10 x }

</div><div class="kvMV">        <b data-chord-name="Bm" data-chord-index="27" data-chord-scope-id="inline-chord-27">Bm</b>                     <b data-chord-name="G" data-chord-index="28" data-chord-scope-id="inline-chord-28">G</b>
See the west wind move like a lover so
</div><div class="kvMV">                    <b data-chord-name="D" data-chord-index="29" data-chord-scope-id="inline-chord-29">D</b>
Upon the fields of barley
</div><div class="kvMV">          <b data-chord-name="Bm" data-chord-index="30" data-chord-scope-id="inline-chord-30">Bm</b>                 <b data-chord-name="G" data-chord-index="31" data-chord-scope-id="inline-chord-31">G</b>        <b data-chord-name="D" data-chord-index="32" data-chord-scope-id="inline-chord-32">D</b>
Feel her body rise when you kiss her mouth
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="33" data-chord-scope-id="inline-chord-33">G</b>         <b data-chord-name="A" data-chord-index="34" data-chord-scope-id="inline-chord-34">A</b>              <b data-chord-name="D" data-chord-index="35" data-chord-scope-id="inline-chord-35">D</b>
Among the fields of gold


{ Play this part with the same patterns described above for G, D and A }
{ Pull the three strings simultaneously 4 times per measure }

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="36" data-chord-scope-id="inline-chord-36">G</b>                      <b data-chord-name="D" data-chord-index="37" data-chord-scope-id="inline-chord-37">D</b>
I never made promises lightly
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="38" data-chord-scope-id="inline-chord-38">G</b>                    <b data-chord-name="D" data-chord-index="39" data-chord-scope-id="inline-chord-39">D</b>
And there have been some that I&#x27;ve broken
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="40" data-chord-scope-id="inline-chord-40">G</b>                   <b data-chord-name="D" data-chord-index="41" data-chord-scope-id="inline-chord-41">D</b>
But I swear in the days still left
</div><div class="kvMV"><div class="tabs"><span class="tab">e|-------------------|-------------------|-- 
B|-------------------|-------------------|-- 
G|--12---11-11---9-7-|--12---11-11---9-7-|-- 
</span></div>
</div><div class="kvMV">       <b data-chord-name="G" data-chord-index="42" data-chord-scope-id="inline-chord-42">G</b>       <b data-chord-name="A" data-chord-index="43" data-chord-scope-id="inline-chord-43">A</b>         <b data-chord-name="D" data-chord-index="44" data-chord-scope-id="inline-chord-44">D</b>
We&#x27;ll walk in fields of gold
</div><div class="kvMV">       <b data-chord-name="G" data-chord-index="45" data-chord-scope-id="inline-chord-45">G</b>       <b data-chord-name="A" data-chord-index="46" data-chord-scope-id="inline-chord-46">A</b>             <b data-chord-name="D" data-chord-index="47" data-chord-scope-id="inline-chord-47">D</b>
We&#x27;ll walk in fields of gold


{ Guitar solo }
</div><div class="kvMV"><div class="tabs"><span class="tab">e|--10-9-7--------|--10-9-7-----------|-------------------|-- 
B|----------10-10-|----------10-10/12-|--12--10-10----5/7-|-- 
G|----------------|-------------------|-------------7-----|-- 
D|----------------|-------------------|-------------------|-- 
A|----------------|-------------------|-------------------|-- 
E|----------------|-------------------|-------------------|-- 
</span>
<span class="tab">e|--10-9-7--------|--10-9-7---------|------------------|-- 
B|----------10-10-|----------10--10-|--5-7-8--7-7--5---|-- 
G|----------------|-----------------|----------------7-|-- 
D|----------------|-----------------|------------------|-- 
A|----------------|-----------------|------------------|-- 
E|----------------|-----------------|------------------|-- 
</span></div>

{ Fast fingering again }

</div><div class="kvMV">      <b data-chord-name="Bm" data-chord-index="48" data-chord-scope-id="inline-chord-48">Bm</b>                            <b data-chord-name="G" data-chord-index="49" data-chord-scope-id="inline-chord-49">G</b>
Many years have passed since those summer days
</div><div class="kvMV">                     <b data-chord-name="D" data-chord-index="50" data-chord-scope-id="inline-chord-50">D</b>
Among the fields of barley
</div><div class="kvMV">         <b data-chord-name="Bm" data-chord-index="51" data-chord-scope-id="inline-chord-51">Bm</b>                  <b data-chord-name="G" data-chord-index="52" data-chord-scope-id="inline-chord-52">G</b>        <b data-chord-name="D" data-chord-index="53" data-chord-scope-id="inline-chord-53">D</b>
See the children run as the sun goes down
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="54" data-chord-scope-id="inline-chord-54">G</b>         <b data-chord-name="A" data-chord-index="55" data-chord-scope-id="inline-chord-55">A</b>             <b data-chord-name="D" data-chord-index="56" data-chord-scope-id="inline-chord-56">D</b>
Among the fields of gold


</div><div class="kvMV">         <b data-chord-name="Bm" data-chord-index="57" data-chord-scope-id="inline-chord-57">Bm</b>                  <b data-chord-name="G" data-chord-index="58" data-chord-scope-id="inline-chord-58">G</b>
You&#x27;ll remember me when the west wind moves
</div><div class="kvMV">                    <b data-chord-name="D" data-chord-index="59" data-chord-scope-id="inline-chord-59">D</b>
Upon the fields of barley
</div><div class="kvMV">         <b data-chord-name="Bm" data-chord-index="60" data-chord-scope-id="inline-chord-60">Bm</b>                  <b data-chord-name="G" data-chord-index="61" data-chord-scope-id="inline-chord-61">G</b>       <b data-chord-name="D" data-chord-index="62" data-chord-scope-id="inline-chord-62">D</b>
You can tell the sun in his jealous sky
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="63" data-chord-scope-id="inline-chord-63">G</b>         <b data-chord-name="A" data-chord-index="64" data-chord-scope-id="inline-chord-64">A</b>             <b data-chord-name="D" data-chord-index="65" data-chord-scope-id="inline-chord-65">D</b>
When we walked in fields of gold

</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="66" data-chord-scope-id="inline-chord-66">G</b>         <b data-chord-name="A" data-chord-index="67" data-chord-scope-id="inline-chord-67">A</b>             <b data-chord-name="D" data-chord-index="68" data-chord-scope-id="inline-chord-68">D</b>
When we walked in fields of gold
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="69" data-chord-scope-id="inline-chord-69">G</b>         <b data-chord-name="A" data-chord-index="70" data-chord-scope-id="inline-chord-70">A</b>
When we walked in fields of gold

D  G  { 7 times }
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="71" data-chord-scope-id="inline-chord-71">D</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function FieldsOfGoldPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/sting/fields-of-gold/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="sting"
        songSlug="fields-of-gold"
      />
      <FloatingMenu />
    </>
  );
}
