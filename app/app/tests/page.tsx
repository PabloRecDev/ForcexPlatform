import TestRunner from '@/components/TestRunner';

export default function Page() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-brand text-[26px] font-semibold tracking-tight text-zinc-950">
          Tests
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-500">
          Elige un tema, decide qué practicar y empieza. Si fallas, te llevamos al punto exacto
          del temario.
        </p>
      </div>

      <TestRunner />
    </div>
  );
}
