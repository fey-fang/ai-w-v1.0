import { createBrowserRouter } from 'react-router';
import React from 'react';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { Workplace } from './components/Workplace';
import { PlaceholderPage } from './components/PlaceholderPage';
import { DataSourceManagement } from './components/DataSourceManagement';
import { DataAccessSystem } from './components/DataAccessSystem';
import { ClueDisposal } from './components/ClueDisposal';
import { EvidenceManagement } from './components/EvidenceManagement';
import { SuspectManagement } from './components/SuspectManagement';
import { CaseGuidance } from './components/CaseGuidance';
import { CrossDepartmentCooperation } from './components/CrossDepartmentCooperation';
import { CaseStatistics } from './components/CaseStatistics';
import { SmartRecord } from './components/SmartRecord';
import { IntelligentAnalysis } from './components/IntelligentAnalysis';
import { FundControl } from './components/FundControl';
import { CommandScreen } from './components/CommandScreen';
import { MobileApp } from './components/MobileApp';
import { NotificationCenter } from './components/NotificationCenter';
import { AlertCenter } from './components/AlertCenter';
import { HelpCenter } from './components/HelpCenter';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Login,
  },
  {
    path: '/command-screen',
    Component: CommandScreen,
  },
  {
    path: '/mobile',
    Component: MobileApp,
  },
  {
    path: '/',
    Component: Layout,
    children: [
      {
        path: 'workplace',
        Component: Workplace,
      },
      {
        path: 'clue-disposal',
        Component: ClueDisposal,
      },
      {
        path: 'evidence',
        Component: EvidenceManagement,
      },
      {
        path: 'suspect',
        Component: SuspectManagement,
      },
      {
        path: 'guidance',
        Component: CaseGuidance,
      },
      {
        path: 'cooperation',
        Component: CrossDepartmentCooperation,
      },
      {
        path: 'smart-record',
        Component: SmartRecord,
      },
      {
        path: 'fund-control',
        Component: FundControl,
      },
      {
        path: 'data',
        Component: DataSourceManagement,
      },
      {
        path: 'data-access',
        Component: DataAccessSystem,
      },
      {
        path: 'statistics',
        Component: CaseStatistics,
      },
      {
        path: 'analysis',
        Component: IntelligentAnalysis,
      },
      {
        path: 'notifications',
        Component: NotificationCenter,
      },
      {
        path: 'alerts',
        Component: AlertCenter,
      },
      {
        path: 'help',
        Component: HelpCenter,
      },
      {
        path: 'system',
        element: React.createElement(PlaceholderPage, { title: "系统管理", description: "系统管理功能开发中..." }),
      },
    ],
  },
]);