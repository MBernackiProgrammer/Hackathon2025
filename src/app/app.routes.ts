import { Routes } from '@angular/router';
import { GameComponent } from './Game/game/game.component'
import { MiniGameComponent } from './Game/mini-game/mini-game.component';
import { StartPanelComponent } from './StartPanel/start-panel/start-panel.component';
import { BadEndingComponent } from './Endings/bad-ending/bad-ending.component';
import { GoodEndingComponent } from './Endings/good-ending/good-ending.component';

export const routes: Routes = [
    { 
        path: '', 
        component: StartPanelComponent, 
        pathMatch: 'full'
    },
    { 
        path: 'game', 
        component: GameComponent, 
        pathMatch: 'full'
    },
    { 
        path: 'mini-game', 
        component: MiniGameComponent, 
        pathMatch: 'full'
    },
    { 
        path: 'lose', 
        component: BadEndingComponent, 
        pathMatch: 'full'
    },
    { 
        path: 'win', 
        component: GoodEndingComponent, 
        pathMatch: 'full'
    },
];
