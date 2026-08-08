import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-ben-jor/pais-tropical-fio-maravilha-taj-mahal/

const cifra = `Jorge Ben Jor - Pais Tropical Fio Maravilha Taj Mahal

<div class="kvMV">[Intro] <b data-chord-name="Em7" data-chord-index="0" data-chord-scope-id="inline-chord-0">Em7</b>  <b data-chord-name="D" data-chord-index="1" data-chord-scope-id="inline-chord-1">D</b>  <b data-chord-name="C" data-chord-index="2" data-chord-scope-id="inline-chord-2">C</b>  <b data-chord-name="D7" data-chord-index="3" data-chord-scope-id="inline-chord-3">D7</b>
</div><div class="kvMV">        <b data-chord-name="Em7" data-chord-index="4" data-chord-scope-id="inline-chord-4">Em7</b>  <b data-chord-name="D" data-chord-index="5" data-chord-scope-id="inline-chord-5">D</b>  <b data-chord-name="C" data-chord-index="6" data-chord-scope-id="inline-chord-6">C</b>  <b data-chord-name="D7" data-chord-index="7" data-chord-scope-id="inline-chord-7">D7</b>


</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="8" data-chord-scope-id="inline-chord-8">Em7</b>  <b data-chord-name="D" data-chord-index="9" data-chord-scope-id="inline-chord-9">D</b>  <b data-chord-name="C" data-chord-index="10" data-chord-scope-id="inline-chord-10">C</b>       <b data-chord-name="D7" data-chord-index="11" data-chord-scope-id="inline-chord-11">D7</b>        <b data-chord-name="Em7" data-chord-index="12" data-chord-scope-id="inline-chord-12">Em7</b>
Moro      num país tropical
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="13" data-chord-scope-id="inline-chord-13">D</b>  <b data-chord-name="C" data-chord-index="14" data-chord-scope-id="inline-chord-14">C</b>       <b data-chord-name="D7" data-chord-index="15" data-chord-scope-id="inline-chord-15">D7</b>        <b data-chord-name="Em7" data-chord-index="16" data-chord-scope-id="inline-chord-16">Em7</b>
     Abençoado por Deus
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="17" data-chord-scope-id="inline-chord-17">D</b>      <b data-chord-name="C" data-chord-index="18" data-chord-scope-id="inline-chord-18">C</b>        <b data-chord-name="D7" data-chord-index="19" data-chord-scope-id="inline-chord-19">D7</b>   <b data-chord-name="Em7" data-chord-index="20" data-chord-scope-id="inline-chord-20">Em7</b>
  E bonito por natureza
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="21" data-chord-scope-id="inline-chord-21">D</b>    <b data-chord-name="C" data-chord-index="22" data-chord-scope-id="inline-chord-22">C</b>
Mas que beleza
</div><div class="kvMV">    <b data-chord-name="D7" data-chord-index="23" data-chord-scope-id="inline-chord-23">D7</b>   <b data-chord-name="Em7" data-chord-index="24" data-chord-scope-id="inline-chord-24">Em7</b>   <b data-chord-name="D" data-chord-index="25" data-chord-scope-id="inline-chord-25">D</b>  <b data-chord-name="C" data-chord-index="26" data-chord-scope-id="inline-chord-26">C</b>
Em fevereiro
</div><div class="kvMV"> <b data-chord-name="D7" data-chord-index="27" data-chord-scope-id="inline-chord-27">D7</b>        <b data-chord-name="Em7" data-chord-index="28" data-chord-scope-id="inline-chord-28">Em7</b>  <b data-chord-name="D" data-chord-index="29" data-chord-scope-id="inline-chord-29">D</b>  <b data-chord-name="C" data-chord-index="30" data-chord-scope-id="inline-chord-30">C</b>
Tem carnaval
</div><div class="kvMV">             <b data-chord-name="D7" data-chord-index="31" data-chord-scope-id="inline-chord-31">D7</b>
Eu tenho um fusca
</div><div class="kvMV">         <b data-chord-name="Em7" data-chord-index="32" data-chord-scope-id="inline-chord-32">Em7</b>      <b data-chord-name="D" data-chord-index="33" data-chord-scope-id="inline-chord-33">D</b>
E um violão
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="34" data-chord-scope-id="inline-chord-34">C</b>
Sou Flamengo
</div><div class="kvMV">         <b data-chord-name="D7" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7</b>             <b data-chord-name="Em7" data-chord-index="36" data-chord-scope-id="inline-chord-36">Em7</b>     <b data-chord-name="D" data-chord-index="37" data-chord-scope-id="inline-chord-37">D</b>  <b data-chord-name="C" data-chord-index="38" data-chord-scope-id="inline-chord-38">C</b>  <b data-chord-name="D7" data-chord-index="39" data-chord-scope-id="inline-chord-39">D7</b>
E tenho uma nega chamada Tereza

[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="C7" data-chord-index="40" data-chord-scope-id="inline-chord-40">C7</b>
Sambaby

Sambaby
</div><div class="kvMV">                                 <b data-chord-name="G7" data-chord-index="41" data-chord-scope-id="inline-chord-41">G7</b>
Sou um menino de mentalidade mediana
</div><div class="kvMV">                   <b data-chord-name="C7" data-chord-index="42" data-chord-scope-id="inline-chord-42">C7</b>
Pois é, mas assim mesmo

Feliz da vida, contente
</div><div class="kvMV">                     <b data-chord-name="G7" data-chord-index="43" data-chord-scope-id="inline-chord-43">G7</b>
Pois não devo nada a ninguém
</div><div class="kvMV">         <b data-chord-name="C7" data-chord-index="44" data-chord-scope-id="inline-chord-44">C7</b>
Pois é, pois eu sou feliz
</div><div class="kvMV">                    <b data-chord-name="D7" data-chord-index="45" data-chord-scope-id="inline-chord-45">D7</b>
Muito feliz comigo mesmo

[Refrão]

</div><div class="kvMV"> <b data-chord-name="Em7" data-chord-index="46" data-chord-scope-id="inline-chord-46">Em7</b>  <b data-chord-name="D" data-chord-index="47" data-chord-scope-id="inline-chord-47">D</b>  <b data-chord-name="C" data-chord-index="48" data-chord-scope-id="inline-chord-48">C</b>       <b data-chord-name="D7" data-chord-index="49" data-chord-scope-id="inline-chord-49">D7</b>        <b data-chord-name="Em7" data-chord-index="50" data-chord-scope-id="inline-chord-50">Em7</b>
Moro      num país tropical
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="51" data-chord-scope-id="inline-chord-51">D</b>  <b data-chord-name="C" data-chord-index="52" data-chord-scope-id="inline-chord-52">C</b>       <b data-chord-name="D7" data-chord-index="53" data-chord-scope-id="inline-chord-53">D7</b>        <b data-chord-name="Em7" data-chord-index="54" data-chord-scope-id="inline-chord-54">Em7</b>
     Abençoado por Deus
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="55" data-chord-scope-id="inline-chord-55">D</b>      <b data-chord-name="C" data-chord-index="56" data-chord-scope-id="inline-chord-56">C</b>        <b data-chord-name="D7" data-chord-index="57" data-chord-scope-id="inline-chord-57">D7</b>   <b data-chord-name="Em7" data-chord-index="58" data-chord-scope-id="inline-chord-58">Em7</b>
  E bonito por natureza
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="59" data-chord-scope-id="inline-chord-59">D</b>    <b data-chord-name="C" data-chord-index="60" data-chord-scope-id="inline-chord-60">C</b>
Mas que beleza
</div><div class="kvMV">    <b data-chord-name="D7" data-chord-index="61" data-chord-scope-id="inline-chord-61">D7</b>   <b data-chord-name="Em7" data-chord-index="62" data-chord-scope-id="inline-chord-62">Em7</b>   <b data-chord-name="D" data-chord-index="63" data-chord-scope-id="inline-chord-63">D</b>  <b data-chord-name="C" data-chord-index="64" data-chord-scope-id="inline-chord-64">C</b>
Em fevereiro
</div><div class="kvMV"> <b data-chord-name="D7" data-chord-index="65" data-chord-scope-id="inline-chord-65">D7</b>        <b data-chord-name="Em7" data-chord-index="66" data-chord-scope-id="inline-chord-66">Em7</b>  <b data-chord-name="D" data-chord-index="67" data-chord-scope-id="inline-chord-67">D</b>  <b data-chord-name="C" data-chord-index="68" data-chord-scope-id="inline-chord-68">C</b>
Tem carnaval
</div><div class="kvMV">             <b data-chord-name="D7" data-chord-index="69" data-chord-scope-id="inline-chord-69">D7</b>
Eu tenho um fusca
</div><div class="kvMV">        <b data-chord-name="Em7" data-chord-index="70" data-chord-scope-id="inline-chord-70">Em7</b>   <b data-chord-name="D" data-chord-index="71" data-chord-scope-id="inline-chord-71">D</b>
E um violão
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="72" data-chord-scope-id="inline-chord-72">C</b>
Sou Flamengo
</div><div class="kvMV">         <b data-chord-name="D7" data-chord-index="73" data-chord-scope-id="inline-chord-73">D7</b>             <b data-chord-name="Em7" data-chord-index="74" data-chord-scope-id="inline-chord-74">Em7</b>     <b data-chord-name="D" data-chord-index="75" data-chord-scope-id="inline-chord-75">D</b>  <b data-chord-name="C" data-chord-index="76" data-chord-scope-id="inline-chord-76">C</b>  <b data-chord-name="D7" data-chord-index="77" data-chord-scope-id="inline-chord-77">D7</b>
E tenho uma nega chamada Tereza

[Segunda Parte]

</div><div class="kvMV">    <b data-chord-name="C7" data-chord-index="78" data-chord-scope-id="inline-chord-78">C7</b>
Sambaby

Sambaby
</div><div class="kvMV">                          <b data-chord-name="G7" data-chord-index="79" data-chord-scope-id="inline-chord-79">G7</b>
Eu posso não ser um band leader
</div><div class="kvMV">                   <b data-chord-name="C7" data-chord-index="80" data-chord-scope-id="inline-chord-80">C7</b>
Pois é, mas assim mesmo lá em casa todos amigos
</div><div class="kvMV">                         <b data-chord-name="G7" data-chord-index="81" data-chord-scope-id="inline-chord-81">G7</b>
Meus camaradinhas me respeitam
</div><div class="kvMV">        <b data-chord-name="C7" data-chord-index="82" data-chord-scope-id="inline-chord-82">C7</b>
Pois é, essa é a razão da simpatia
</div><div class="kvMV">                   <b data-chord-name="D7" data-chord-index="83" data-chord-scope-id="inline-chord-83">D7</b>
Do poder, do algo mais e da alegria

[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="84" data-chord-scope-id="inline-chord-84">Em7</b>             <b data-chord-name="C" data-chord-index="85" data-chord-scope-id="inline-chord-85">C</b>     <b data-chord-name="D9" data-chord-index="86" data-chord-scope-id="inline-chord-86">D9</b>        <b data-chord-name="Em7" data-chord-index="87" data-chord-scope-id="inline-chord-87">Em7</b> <b data-chord-name="C" data-chord-index="88" data-chord-scope-id="inline-chord-88">C</b> <b data-chord-name="D9" data-chord-index="89" data-chord-scope-id="inline-chord-89">D9</b> <b data-chord-name="Em7" data-chord-index="90" data-chord-scope-id="inline-chord-90">Em7</b>
E novamente ele chegou com inspiração,  com muito amor
</div><div class="kvMV"><b data-chord-name="C" data-chord-index="91" data-chord-scope-id="inline-chord-91">C</b>          <b data-chord-name="D9" data-chord-index="92" data-chord-scope-id="inline-chord-92">D9</b>   <b data-chord-name="Em7" data-chord-index="93" data-chord-scope-id="inline-chord-93">Em7</b>     <b data-chord-name="C" data-chord-index="94" data-chord-scope-id="inline-chord-94">C</b>  <b data-chord-name="D9" data-chord-index="95" data-chord-scope-id="inline-chord-95">D9</b>
  E emoção com explosão, em gol
</div><div class="kvMV">  <b data-chord-name="Em7" data-chord-index="96" data-chord-scope-id="inline-chord-96">Em7</b>                   <b data-chord-name="C" data-chord-index="97" data-chord-scope-id="inline-chord-97">C</b> <b data-chord-name="D9" data-chord-index="98" data-chord-scope-id="inline-chord-98">D9</b>     <b data-chord-name="Em7" data-chord-index="99" data-chord-scope-id="inline-chord-99">Em7</b>                <b data-chord-name="C" data-chord-index="100" data-chord-scope-id="inline-chord-100">C</b>
Sacudindo a torcida aos 33 minutos do segundo tempo
</div><div class="kvMV"> <b data-chord-name="D9" data-chord-index="101" data-chord-scope-id="inline-chord-101">D9</b> <b data-chord-name="Em7" data-chord-index="102" data-chord-scope-id="inline-chord-102">Em7</b>                 <b data-chord-name="C" data-chord-index="103" data-chord-scope-id="inline-chord-103">C</b>        <b data-chord-name="Em7" data-chord-index="104" data-chord-scope-id="inline-chord-104">Em7</b>  <b data-chord-name="C" data-chord-index="105" data-chord-scope-id="inline-chord-105">C</b>  <b data-chord-name="D9" data-chord-index="106" data-chord-scope-id="inline-chord-106">D9</b>
Depois de fazer uma jogada celestial, em gol

</div><div class="kvMV">  <b data-chord-name="Em7" data-chord-index="107" data-chord-scope-id="inline-chord-107">Em7</b>                      <b data-chord-name="C" data-chord-index="108" data-chord-scope-id="inline-chord-108">C</b>    <b data-chord-name="D9" data-chord-index="109" data-chord-scope-id="inline-chord-109">D9</b>       <b data-chord-name="Em7" data-chord-index="110" data-chord-scope-id="inline-chord-110">Em7</b>
Tabelou, driblou dois zagueiros, deu  um toque driblou
</div><div class="kvMV">       <b data-chord-name="C" data-chord-index="111" data-chord-scope-id="inline-chord-111">C</b>  <b data-chord-name="D9" data-chord-index="112" data-chord-scope-id="inline-chord-112">D9</b>
O goleiro
</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="113" data-chord-scope-id="inline-chord-113">Em7</b>                        <b data-chord-name="C" data-chord-index="114" data-chord-scope-id="inline-chord-114">C</b>          <b data-chord-name="D9" data-chord-index="115" data-chord-scope-id="inline-chord-115">D9</b>     <b data-chord-name="Em7" data-chord-index="116" data-chord-scope-id="inline-chord-116">Em7</b>
Só não entrou com bola e tudo porque teve humildade
</div><div class="kvMV">       <b data-chord-name="C" data-chord-index="117" data-chord-scope-id="inline-chord-117">C</b>  <b data-chord-name="D9" data-chord-index="118" data-chord-scope-id="inline-chord-118">D9</b>
Em gol
</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="119" data-chord-scope-id="inline-chord-119">Em7</b>                         <b data-chord-name="C" data-chord-index="120" data-chord-scope-id="inline-chord-120">C</b>     <b data-chord-name="D9" data-chord-index="121" data-chord-scope-id="inline-chord-121">D9</b>          <b data-chord-name="Em7" data-chord-index="122" data-chord-scope-id="inline-chord-122">Em7</b>
Foi um gol de classe onde ele mostrou sua malícia e
</div><div class="kvMV">         <b data-chord-name="C" data-chord-index="123" data-chord-scope-id="inline-chord-123">C</b>  <b data-chord-name="D9" data-chord-index="124" data-chord-scope-id="inline-chord-124">D9</b>
Sua raça

</div><div class="kvMV">   <b data-chord-name="Em7" data-chord-index="125" data-chord-scope-id="inline-chord-125">Em7</b>                    <b data-chord-name="C" data-chord-index="126" data-chord-scope-id="inline-chord-126">C</b>               <b data-chord-name="D9" data-chord-index="127" data-chord-scope-id="inline-chord-127">D9</b>     <b data-chord-name="Em7" data-chord-index="128" data-chord-scope-id="inline-chord-128">Em7</b>
Foi um gol de anjo um verdadeiro gol de placa que a
</div><div class="kvMV">              <b data-chord-name="C" data-chord-index="129" data-chord-scope-id="inline-chord-129">C</b>                <b data-chord-name="D9" data-chord-index="130" data-chord-scope-id="inline-chord-130">D9</b>
Galera agradecida se encantava
</div><div class="kvMV">  <b data-chord-name="Em7" data-chord-index="131" data-chord-scope-id="inline-chord-131">Em7</b>                   <b data-chord-name="C" data-chord-index="132" data-chord-scope-id="inline-chord-132">C</b>                <b data-chord-name="D9" data-chord-index="133" data-chord-scope-id="inline-chord-133">D9</b>
Foi um gol de anjo um verdadeiro gol de placa que a
</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="134" data-chord-scope-id="inline-chord-134">Em7</b>              <b data-chord-name="C" data-chord-index="135" data-chord-scope-id="inline-chord-135">C</b>                <b data-chord-name="D9" data-chord-index="136" data-chord-scope-id="inline-chord-136">D9</b>
Galera agradecida se encantava

[Refrão]

</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="137" data-chord-scope-id="inline-chord-137">Em7</b>          <b data-chord-name="Am7" data-chord-index="138" data-chord-scope-id="inline-chord-138">Am7</b>     <b data-chord-name="Bm7" data-chord-index="139" data-chord-scope-id="inline-chord-139">Bm7</b>        <b data-chord-name="Em7" data-chord-index="140" data-chord-scope-id="inline-chord-140">Em7</b>  <b data-chord-name="Am7" data-chord-index="141" data-chord-scope-id="inline-chord-141">Am7</b>  <b data-chord-name="Bm7" data-chord-index="142" data-chord-scope-id="inline-chord-142">Bm7</b>
Fio maravilha, nós gostamos de você
</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="143" data-chord-scope-id="inline-chord-143">Em7</b>          <b data-chord-name="C" data-chord-index="144" data-chord-scope-id="inline-chord-144">C</b>         <b data-chord-name="D9" data-chord-index="145" data-chord-scope-id="inline-chord-145">D9</b>           <b data-chord-name="Em7" data-chord-index="146" data-chord-scope-id="inline-chord-146">Em7</b>  <b data-chord-name="C" data-chord-index="147" data-chord-scope-id="inline-chord-147">C</b>  <b data-chord-name="D9" data-chord-index="148" data-chord-scope-id="inline-chord-148">D9</b>
Fio maravilha faz mais um pra gente ver
</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="149" data-chord-scope-id="inline-chord-149">Em7</b>          <b data-chord-name="Am7" data-chord-index="150" data-chord-scope-id="inline-chord-150">Am7</b>     <b data-chord-name="Bm7" data-chord-index="151" data-chord-scope-id="inline-chord-151">Bm7</b>        <b data-chord-name="Em7" data-chord-index="152" data-chord-scope-id="inline-chord-152">Em7</b>  <b data-chord-name="Am7" data-chord-index="153" data-chord-scope-id="inline-chord-153">Am7</b>  <b data-chord-name="Bm7" data-chord-index="154" data-chord-scope-id="inline-chord-154">Bm7</b>
Fio maravilha, nós gostamos de você
</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="155" data-chord-scope-id="inline-chord-155">Em7</b>          <b data-chord-name="C" data-chord-index="156" data-chord-scope-id="inline-chord-156">C</b>         <b data-chord-name="D9" data-chord-index="157" data-chord-scope-id="inline-chord-157">D9</b>           <b data-chord-name="Em7" data-chord-index="158" data-chord-scope-id="inline-chord-158">Em7</b>  <b data-chord-name="C" data-chord-index="159" data-chord-scope-id="inline-chord-159">C</b>  <b data-chord-name="D9" data-chord-index="160" data-chord-scope-id="inline-chord-160">D9</b>
Fio maravilha faz mais um pra gente ver

</div><div class="kvMV">       <b data-chord-name="Am7" data-chord-index="161" data-chord-scope-id="inline-chord-161">Am7</b>  <b data-chord-name="Bm7" data-chord-index="162" data-chord-scope-id="inline-chord-162">Bm7</b>  <b data-chord-name="Em" data-chord-index="163" data-chord-scope-id="inline-chord-163">Em</b>
Taj Mahal        Taj Mahal
</div><div class="kvMV">       <b data-chord-name="Am7" data-chord-index="164" data-chord-scope-id="inline-chord-164">Am7</b>  <b data-chord-name="Bm7" data-chord-index="165" data-chord-scope-id="inline-chord-165">Bm7</b>  <b data-chord-name="Em" data-chord-index="166" data-chord-scope-id="inline-chord-166">Em</b>
Taj Mahal        Taj Mahal

</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="167" data-chord-scope-id="inline-chord-167">Am7</b>  <b data-chord-name="Bm7" data-chord-index="168" data-chord-scope-id="inline-chord-168">Bm7</b>  <b data-chord-name="Em" data-chord-index="169" data-chord-scope-id="inline-chord-169">Em</b>
Tê tê teteretete
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="170" data-chord-scope-id="inline-chord-170">Am7</b>  <b data-chord-name="Bm7" data-chord-index="171" data-chord-scope-id="inline-chord-171">Bm7</b>  <b data-chord-name="Em" data-chord-index="172" data-chord-scope-id="inline-chord-172">Em</b>
Tê tê teteretete

</div><div class="kvMV">       <b data-chord-name="Am7" data-chord-index="173" data-chord-scope-id="inline-chord-173">Am7</b>  <b data-chord-name="Bm7" data-chord-index="174" data-chord-scope-id="inline-chord-174">Bm7</b>  <b data-chord-name="Em" data-chord-index="175" data-chord-scope-id="inline-chord-175">Em</b>
Taj Mahal        Taj Mahal
</div><div class="kvMV">       <b data-chord-name="Am7" data-chord-index="176" data-chord-scope-id="inline-chord-176">Am7</b>  <b data-chord-name="Bm7" data-chord-index="177" data-chord-scope-id="inline-chord-177">Bm7</b>  <b data-chord-name="Em" data-chord-index="178" data-chord-scope-id="inline-chord-178">Em</b>
Taj Mahal        Taj Mahal

</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="179" data-chord-scope-id="inline-chord-179">Am7</b>  <b data-chord-name="Bm7" data-chord-index="180" data-chord-scope-id="inline-chord-180">Bm7</b>  <b data-chord-name="Em" data-chord-index="181" data-chord-scope-id="inline-chord-181">Em</b>
Tê tê teteretete
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="182" data-chord-scope-id="inline-chord-182">Am7</b>  <b data-chord-name="Bm7" data-chord-index="183" data-chord-scope-id="inline-chord-183">Bm7</b>  <b data-chord-name="Em" data-chord-index="184" data-chord-scope-id="inline-chord-184">Em</b>
Tê tê teteretete

</div><div class="kvMV"> <b data-chord-name="Am7" data-chord-index="185" data-chord-scope-id="inline-chord-185">Am7</b>                 <b data-chord-name="Bm7" data-chord-index="186" data-chord-scope-id="inline-chord-186">Bm7</b>      <b data-chord-name="Em" data-chord-index="187" data-chord-scope-id="inline-chord-187">Em</b>
Foi a mais linda história de amor
</div><div class="kvMV"> <b data-chord-name="Am7" data-chord-index="188" data-chord-scope-id="inline-chord-188">Am7</b>       <b data-chord-name="Bm7" data-chord-index="189" data-chord-scope-id="inline-chord-189">Bm7</b>          <b data-chord-name="Em" data-chord-index="190" data-chord-scope-id="inline-chord-190">Em</b>
Que até hoje eu já ouvi contar
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="191" data-chord-scope-id="inline-chord-191">Am7</b>                 <b data-chord-name="Bm7" data-chord-index="192" data-chord-scope-id="inline-chord-192">Bm7</b>      <b data-chord-name="Em" data-chord-index="193" data-chord-scope-id="inline-chord-193">Em</b>
Foi a mais linda história de amor
</div><div class="kvMV"> <b data-chord-name="Am7" data-chord-index="194" data-chord-scope-id="inline-chord-194">Am7</b>       <b data-chord-name="Bm7" data-chord-index="195" data-chord-scope-id="inline-chord-195">Bm7</b>          <b data-chord-name="Em" data-chord-index="196" data-chord-scope-id="inline-chord-196">Em</b>
Que até hoje eu já ouvi contar
</div><div class="kvMV">     <b data-chord-name="Am7" data-chord-index="197" data-chord-scope-id="inline-chord-197">Am7</b>                 <b data-chord-name="Bm7" data-chord-index="198" data-chord-scope-id="inline-chord-198">Bm7</b>          <b data-chord-name="Em" data-chord-index="199" data-chord-scope-id="inline-chord-199">Em</b>
Do amor do príncipe Xá-Jehan, pela princesa Nunts Mahal
</div><div class="kvMV">     <b data-chord-name="Am7" data-chord-index="200" data-chord-scope-id="inline-chord-200">Am7</b>                 <b data-chord-name="Bm7" data-chord-index="201" data-chord-scope-id="inline-chord-201">Bm7</b>          <b data-chord-name="Em" data-chord-index="202" data-chord-scope-id="inline-chord-202">Em</b>
Do amor do príncipe Xá-Jehan, pela princesa Nunts Mahal

[Refrão]

</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="203" data-chord-scope-id="inline-chord-203">Am7</b>  <b data-chord-name="Bm7" data-chord-index="204" data-chord-scope-id="inline-chord-204">Bm7</b>  <b data-chord-name="Em" data-chord-index="205" data-chord-scope-id="inline-chord-205">Em</b>
Tê tê teteretete
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="206" data-chord-scope-id="inline-chord-206">Am7</b>  <b data-chord-name="Bm7" data-chord-index="207" data-chord-scope-id="inline-chord-207">Bm7</b>  <b data-chord-name="Em" data-chord-index="208" data-chord-scope-id="inline-chord-208">Em</b>
Tê tê teteretete

</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="209" data-chord-scope-id="inline-chord-209">Am7</b>  <b data-chord-name="Bm7" data-chord-index="210" data-chord-scope-id="inline-chord-210">Bm7</b>  <b data-chord-name="Em" data-chord-index="211" data-chord-scope-id="inline-chord-211">Em</b>
Tê tê teteretete
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="212" data-chord-scope-id="inline-chord-212">Am7</b>  <b data-chord-name="Bm7" data-chord-index="213" data-chord-scope-id="inline-chord-213">Bm7</b>  <b data-chord-name="Em" data-chord-index="214" data-chord-scope-id="inline-chord-214">Em</b>
Tê tê teteretete

</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function PaisTropicalFioMaravilhaTajMahalPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/jorge-ben-jor/pais-tropical-fio-maravilha-taj-mahal/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="jorge-ben-jor"
        songSlug="pais-tropical-fio-maravilha-taj-mahal"
      />
      <FloatingMenu />
    </>
  );
}
