'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

type Person = {
  id: number;
  name: string;
  designation: string;
  image: string;
};

export const AnimatedTooltip = ({
  items,
  classNames = {
    container: 'flex gap-1',
    avatarContainer: 'cursor-pointer transition-transform transform hover:scale-105',
    avatar: 'rounded-full object-cover w-10 h-10 border-2 border-white',
    tooltip:
      'absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-3 p-2 rounded-md bg-black text-white text-sm shadow-lg',
  },
}: {
  items: Person[];
  classNames?: {
    container?: string;
    avatarContainer?: string;
    avatar?: string;
    tooltip?: string;
  };
}) => {
  return (
    <div className={classNames.container}>
      {items.map((item) => (
        <AnimatedTooltipItem
          key={item.id}
          item={item}
          classNames={{
            avatarContainer: classNames.avatarContainer,
            avatar: classNames.avatar,
            tooltip: classNames.tooltip,
          }}
        />
      ))}
    </div>
  );
};

const AnimatedTooltipItem = ({
  item,
  classNames,
}: {
  item: Person;
  classNames: {
    avatarContainer?: string;
    avatar?: string;
    tooltip?: string;
  };
}) => {
  const [isTooltipVisible, setTooltipVisible] = useState(false);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setTooltipVisible(true)}
      onMouseLeave={() => setTooltipVisible(false)}
    >
      <div className={classNames.avatarContainer}>
        <Image
          src={item.image}
          alt={item.name}
          width={40}
          height={40}
          className={classNames.avatar}
        />
      </div>
      <AnimatePresence>
        {isTooltipVisible && (
          <motion.div
            className={classNames.tooltip}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col">
              <span className="font-semibold whitespace-nowrap">{item.name}</span>
              <span className="text-xs text-gray-300">{item.designation}</span>
            </div>
            <div className="absolute w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-black -bottom-[6px] left-1/2 -translate-x-1/2" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
