import React from 'react';

import { View, StyleSheet } from 'react-native';

import { Colors, Radii } from '../theme';

import { getTrendingProgressColor } from '../utils/progressColor';



interface Props {

  progress: number;

  height?: number;

  trending?: boolean;

}



export default function ProgressBar({ progress, height = 10, trending = true }: Props) {

  const pct = Math.min(100, Math.max(0, progress));

  const fillColor = trending ? getTrendingProgressColor(pct) : Colors.accent;



  return (

    <View style={[styles.track, { height }]}>

      <View style={[styles.fill, { width: `${pct}%`, backgroundColor: fillColor }]} />

      {trending && pct > 8 ? (

        <View

          style={[

            styles.glow,

            { width: `${Math.min(pct, 100)}%`, backgroundColor: fillColor },

          ]}

        />

      ) : null}

    </View>

  );

}



const styles = StyleSheet.create({

  track: {

    backgroundColor: Colors.bg3,

    borderRadius: Radii.full,

    overflow: 'hidden',

    width: '100%',

    position: 'relative',

  },

  fill: {

    height: '100%',

    borderRadius: Radii.full,

  },

  glow: {

    position: 'absolute',

    left: 0,

    top: 0,

    height: '100%',

    opacity: 0.35,

    borderRadius: Radii.full,

  },

});

