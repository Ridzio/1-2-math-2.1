import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle } from 'lucide-react';

const Card = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8"
  >
    <div className="bg-blue-50/50 p-6 border-b border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{title}</h2>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
    <div className="p-6">
      {children}
    </div>
  </motion.div>
);

const Slot = ({ value, onClick, active }: { value: string | null, onClick: () => void, active: boolean }) => (
  <button 
    onClick={onClick}
    className={`w-24 h-10 rounded-lg border-2 border-dashed flex items-center justify-center font-medium transition-colors
      ${value ? 'bg-blue-100 border-blue-300 text-blue-800 border-solid' : 
        active ? 'bg-yellow-50 border-yellow-400 cursor-pointer hover:bg-yellow-100' : 'bg-gray-50 border-gray-300 text-gray-400'}`}
  >
    {value || '___'}
  </button>
);

const NotebookSlot = ({ value, onClick, active }: { value: string | null, onClick: () => void, active: boolean }) => (
  <button 
    onClick={onClick}
    className={`w-20 h-28 rounded-r-lg border-l-4 flex items-center justify-center font-bold text-2xl transition-all relative
      ${value ? 'bg-blue-100 border-blue-500 text-blue-800 shadow-sm' : 
        active ? 'bg-yellow-50 border-yellow-400 cursor-pointer hover:bg-yellow-100 border-dashed border-2 border-l-4' : 'bg-gray-50 border-gray-300 text-gray-400 border-dashed border-2 border-l-4'}`}
  >
    <div className="absolute top-2 left-2 right-2 h-3 bg-white/60 rounded-sm"></div>
    {value || '?'}
  </button>
);

const Item = ({ value, selected, onClick }: { key?: React.Key, value: string, selected: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`px-6 py-2 rounded-lg font-medium shadow-sm transition-transform
      ${selected ? 'bg-yellow-400 text-yellow-900 scale-110 ring-2 ring-yellow-500 ring-offset-2' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:scale-105'}`}
  >
    {value}
  </button>
);

const GradeItem = ({ value, selected, onClick }: { key?: React.Key, value: string, selected: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-12 h-12 rounded-full font-bold text-xl shadow-sm transition-transform flex items-center justify-center
      ${selected ? 'bg-yellow-400 text-yellow-900 scale-110 ring-2 ring-yellow-500 ring-offset-2' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:scale-105'}`}
  >
    {value}
  </button>
);

const ActionButtons = ({ onCheck, status }: { onCheck: () => void, status: 'idle' | 'correct' | 'incorrect' }) => (
  <div className="flex flex-col items-center gap-4 mt-4">
    <button
      onClick={onCheck}
      className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-sm transition-colors flex items-center gap-2 active:scale-95 cursor-pointer"
    >
      <CheckCircle2 size={20} />
      Проверить
    </button>
    
    {status === 'correct' && (
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-green-600 font-bold flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg">
        <span className="text-2xl">🎉</span> Молодец! Всё правильно!
      </motion.div>
    )}
    
    {status === 'incorrect' && (
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-red-500 font-bold flex items-center gap-2 bg-red-50 px-4 py-2 rounded-lg">
        <XCircle size={20} /> Подумай ещё!
      </motion.div>
    )}
  </div>
);

const Task1 = () => {
  const [slots, setSlots] = useState<(string | null)>([null, null, null]);
  const [available, setAvailable] = useState<string[]>(['Даша', 'Аня', 'Соня']);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const handleItemClick = (item: string) => {
    if (selectedItem === item) setSelectedItem(null);
    else setSelectedItem(item);
  };

  const handleSlotClick = (index: number) => {
    if (selectedItem) {
      const newSlots = [...slots];
      const newAvailable = available.filter(i => i !== selectedItem);
      
      if (newSlots[index]) {
        newAvailable.push(newSlots[index]!);
      }
      
      newSlots[index] = selectedItem;
      setSlots(newSlots);
      setAvailable(newAvailable);
      setSelectedItem(null);
      setStatus('idle');
    } else if (slots[index]) {
      setAvailable([...available, slots[index]!]);
      const newSlots = [...slots];
      newSlots[index] = null;
      setSlots(newSlots);
      setStatus('idle');
    }
  };

  const checkAnswer = () => {
    if (slots[0] === 'Аня' && slots[1] === 'Даша' && slots[2] === 'Соня') {
      setStatus('correct');
    } else {
      setStatus('incorrect');
    }
  };

  return (
    <Card title="1. Кто где?" description="Даша выше Ани, а Соня выше Даши. Перенеси карточки, чтобы подписать имена девочек.">
      <div className="flex justify-around items-end h-48 mb-6 border-b-2 border-gray-200 pb-2">
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-20 bg-pink-300 rounded-t-full flex items-center justify-center text-2xl shadow-inner">👧</div>
          <Slot value={slots[0]} onClick={() => handleSlotClick(0)} active={!!selectedItem} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-28 bg-purple-300 rounded-t-full flex items-center justify-center text-2xl shadow-inner">👧</div>
          <Slot value={slots[1]} onClick={() => handleSlotClick(1)} active={!!selectedItem} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-36 bg-blue-300 rounded-t-full flex items-center justify-center text-2xl shadow-inner">👧</div>
          <Slot value={slots[2]} onClick={() => handleSlotClick(2)} active={!!selectedItem} />
        </div>
      </div>
      
      <div className="flex justify-center gap-4 mb-6 min-h-[48px] flex-wrap">
        {available.map(name => (
          <Item key={name} value={name} selected={selectedItem === name} onClick={() => handleItemClick(name)} />
        ))}
      </div>

      <ActionButtons onCheck={checkAnswer} status={status} />
    </Card>
  );
};

const Task2 = () => {
  const [slots, setSlots] = useState<(string | null)>([null, null, null]);
  const [available, setAvailable] = useState<string[]>(['5', '4', '3']);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const handleItemClick = (item: string) => {
    if (selectedItem === item) setSelectedItem(null);
    else setSelectedItem(item);
  };

  const handleSlotClick = (index: number) => {
    if (selectedItem) {
      const newSlots = [...slots];
      const newAvailable = available.filter(i => i !== selectedItem);
      
      if (newSlots[index]) {
        newAvailable.push(newSlots[index]!);
      }
      
      newSlots[index] = selectedItem;
      setSlots(newSlots);
      setAvailable(newAvailable);
      setSelectedItem(null);
      setStatus('idle');
    } else if (slots[index]) {
      setAvailable([...available, slots[index]!]);
      const newSlots = [...slots];
      newSlots[index] = null;
      setSlots(newSlots);
      setStatus('idle');
    }
  };

  const checkAnswer = () => {
    if (slots[0] === '4' && slots[1] === '3' && slots[2] === '5') {
      setStatus('correct');
    } else {
      setStatus('incorrect');
    }
  };

  return (
    <Card title="2. Оценки за контрольную" description="Миша решил контрольную работу лучше Феди, но хуже Оли. Какую оценку получил каждый ученик?">
      <div className="flex justify-around items-center mb-8 mt-4 flex-wrap gap-4">
        <div className="flex flex-col items-center gap-3">
          <div className="text-sm font-bold text-gray-700">Тетрадь Миши</div>
          <NotebookSlot value={slots[0]} onClick={() => handleSlotClick(0)} active={!!selectedItem} />
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="text-sm font-bold text-gray-700">Тетрадь Феди</div>
          <NotebookSlot value={slots[1]} onClick={() => handleSlotClick(1)} active={!!selectedItem} />
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="text-sm font-bold text-gray-700">Тетрадь Оли</div>
          <NotebookSlot value={slots[2]} onClick={() => handleSlotClick(2)} active={!!selectedItem} />
        </div>
      </div>

      <div className="flex justify-center gap-4 mb-6 min-h-[48px]">
        {available.map(grade => (
          <GradeItem key={grade} value={grade} selected={selectedItem === grade} onClick={() => handleItemClick(grade)} />
        ))}
      </div>

      <ActionButtons onCheck={checkAnswer} status={status} />
    </Card>
  );
};

const Pencil = ({ length, colorHex, onClick, isSelected }: { key?: React.Key, length: number, colorHex: string | null | undefined, onClick: () => void, isSelected: boolean }) => {
  const totalWidth = length + 60;
  return (
    <div 
      className={`cursor-pointer transition-all ${isSelected ? 'ring-4 ring-yellow-400 ring-offset-2 rounded-md scale-[1.02]' : 'hover:scale-[1.01]'}`}
      onClick={onClick}
      style={{ width: totalWidth, height: 32 }}
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${totalWidth} 32`} preserveAspectRatio="none">
        <path d="M 6 2 L 16 2 L 16 30 L 6 30 Q 2 30 2 26 L 2 6 Q 2 2 6 2 Z" fill="#f9a8d4" stroke="#4b5563" strokeWidth="2" />
        <rect x="16" y="2" width="12" height="28" fill="#d1d5db" stroke="#4b5563" strokeWidth="2" />
        <line x1="20" y1="2" x2="20" y2="30" stroke="#9ca3af" strokeWidth="1" />
        <line x1="24" y1="2" x2="24" y2="30" stroke="#9ca3af" strokeWidth="1" />
        <rect x="28" y="2" width={length} height="28" fill={colorHex || '#e5e7eb'} stroke="#4b5563" strokeWidth="2" className="transition-colors duration-300" />
        <line x1="28" y1="11" x2={28 + length} y2="11" stroke="#000000" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="28" y1="21" x2={28 + length} y2="21" stroke="#000000" strokeOpacity="0.1" strokeWidth="1" />
        <polygon points={`${28 + length},2 ${28 + length + 30},16 ${28 + length},30`} fill="#fcd34d" stroke="#4b5563" strokeWidth="2" strokeLinejoin="round" />
        <polygon points={`${28 + length + 20},10.6 ${28 + length + 30},16 ${28 + length + 20},21.4`} fill={colorHex || '#4b5563'} className="transition-colors duration-300" />
      </svg>
    </div>
  );
};

const colors = [
  { id: 'purple', name: 'Фиолетовый', hex: '#8b5cf6' },
  { id: 'orange', name: 'Оранжевый', hex: '#f97316' },
  { id: 'blue', name: 'Голубой', hex: '#0ea5e9' },
  { id: 'yellow', name: 'Жёлтый', hex: '#eab308' },
];

const Task3 = () => {
  const [pencilColors, setPencilColors] = useState<(string | null)>([null, null, null, null]);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const handlePencilClick = (index: number) => {
    if (selectedColor) {
      const newColors = [...pencilColors];
      newColors[index] = selectedColor;
      setPencilColors(newColors);
      setStatus('idle');
    } else if (pencilColors[index]) {
      const newColors = [...pencilColors];
      newColors[index] = null;
      setPencilColors(newColors);
      setStatus('idle');
    }
  };

  const checkAnswer = () => {
    if (pencilColors[0] === 'purple' && pencilColors[1] === 'yellow' && pencilColors[2] === 'blue' && pencilColors[3] === 'orange') {
      setStatus('correct');
    } else {
      setStatus('incorrect');
    }
  };

  return (
    <Card title="3. Цветные карандаши" description="У Яны сломались 4 карандаша: фиолетовый, оранжевый, голубой и жёлтый. Жёлтый карандаш короче фиолетового, но длиннее голубого. Голубой карандаш не самый короткий. Раскрась карандаши Яны.">
      
      <div className="flex justify-center gap-3 mb-8 flex-wrap">
        {colors.map(c => (
          <button
            key={c.id}
            onClick={() => setSelectedColor(c.id === selectedColor ? null : c.id)}
            className={`px-4 py-2 rounded-full font-medium transition-transform shadow-sm cursor-pointer ${selectedColor === c.id ? 'scale-110 ring-4 ring-offset-2' : 'hover:scale-105'}`}
            style={{ backgroundColor: c.hex, color: 'white', '--tw-ring-color': c.hex } as React.CSSProperties}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-6 mb-8">
        {[200, 160, 120, 80].map((len, i) => (
          <Pencil 
            key={i} 
            length={len} 
            colorHex={pencilColors[i] ? colors.find(c => c.id === pencilColors[i])?.hex : null} 
            onClick={() => handlePencilClick(i)}
            isSelected={!!selectedColor && !pencilColors[i]}
          />
        ))}
      </div>

      <ActionButtons onCheck={checkAnswer} status={status} />
    </Card>
  );
};

const Task4 = () => {
  const [longest, setLongest] = useState<string | null>(null);
  const [narrowest, setNarrowest] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const options = ['Красная', 'Синяя', 'Зелёная'];

  const checkAnswer = () => {
    if (longest === 'Красная' && narrowest === 'Красная') {
      setStatus('correct');
    } else {
      setStatus('incorrect');
    }
  };

  return (
    <Card title="4. Разноцветные ленты" description="Красная лента длиннее синей. Синяя лента шире зелёной. Зелёная лента короче синей. Красная лента уже зелёной. Какая лента самая длинная? Какая лента самая узкая?">
      
      <div className="flex flex-col gap-6 mb-8 max-w-lg mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 p-5 rounded-xl border border-gray-100 shadow-sm">
          <span className="font-bold text-gray-700">Самая длинная лента:</span>
          <div className="flex gap-2 flex-wrap">
            {options.map(opt => (
              <button
                key={`long-${opt}`}
                onClick={() => { setLongest(opt); setStatus('idle'); }}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${longest === opt ? 'bg-blue-500 text-white shadow-md scale-105' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 p-5 rounded-xl border border-gray-100 shadow-sm">
          <span className="font-bold text-gray-700">Самая узкая лента:</span>
          <div className="flex gap-2 flex-wrap">
            {options.map(opt => (
              <button
                key={`narrow-${opt}`}
                onClick={() => { setNarrowest(opt); setStatus('idle'); }}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${narrowest === opt ? 'bg-blue-500 text-white shadow-md scale-105' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ActionButtons onCheck={checkAnswer} status={status} />
    </Card>
  );
};

const Task5 = () => {
  const [tallest, setTallest] = useState<string | null>(null);
  const [shortest, setShortest] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const options = ['Толя', 'Дима', 'Игорь', 'Витя'];

  const checkAnswer = () => {
    if (tallest === 'Игорь' && shortest === 'Толя') {
      setStatus('correct');
    } else {
      setStatus('incorrect');
    }
  };

  return (
    <Card title="5. Кто выше?" description="Толя на 3 см ниже Димы. Игорь на 10 см выше Толи. Витя на 1 см выше Димы. Кто самый высокий? Кто самый низкий?">
      
      <div className="flex flex-col gap-6 mb-8 max-w-lg mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 p-5 rounded-xl border border-gray-100 shadow-sm">
          <span className="font-bold text-gray-700">Самый высокий:</span>
          <div className="flex gap-2 flex-wrap">
            {options.map(opt => (
              <button
                key={`tall-${opt}`}
                onClick={() => { setTallest(opt); setStatus('idle'); }}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${tallest === opt ? 'bg-blue-500 text-white shadow-md scale-105' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 p-5 rounded-xl border border-gray-100 shadow-sm">
          <span className="font-bold text-gray-700">Самый низкий:</span>
          <div className="flex gap-2 flex-wrap">
            {options.map(opt => (
              <button
                key={`short-${opt}`}
                onClick={() => { setShortest(opt); setStatus('idle'); }}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${shortest === opt ? 'bg-blue-500 text-white shadow-md scale-105' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ActionButtons onCheck={checkAnswer} status={status} />
    </Card>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-gray-900">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mb-4 tracking-tight">
            Математика 1-2 класс
          </h1>
          <p className="text-lg text-blue-600 font-medium">
            Логические задачи
          </p>
        </header>

        <main className="space-y-8">
          <Task1 />
          <Task2 />
          <Task3 />
          <Task4 />
          <Task5 />
        </main>
        
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>Успехов в учёбе!</p>
        </footer>
      </div>
    </div>
  );
}
