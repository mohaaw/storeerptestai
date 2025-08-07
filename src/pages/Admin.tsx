import React from 'react';
import { useI18n } from '@/contexts/I18nContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Shield,
  Users,
  Database,
  Server,
  AlertTriangle,
  CheckCircle,
  Clock,
  HardDrive,
  Cpu,
  Wifi,
  Activity,
  FileText,
  Download,
  RefreshCw
} from 'lucide-react';

const Admin: React.FC = () => {
  const { t } = useI18n();

  // Mock system data
  const systemStats = {
    uptime: '15 days, 7 hours',
    cpuUsage: 35,
    memoryUsage: 62,
    diskUsage: 45,
    networkStatus: 'Connected',
    activeUsers: 12,
    totalUsers: 25,
    databaseSize: '2.4 GB'
  };

  const systemLogs = [
    {
      id: 1,
      timestamp: '2024-01-16 10:30:15',
      level: 'INFO',
      module: 'Authentication',
      message: 'User john.doe@store.com logged in successfully',
      ip: '192.168.1.101'
    },
    {
      id: 2,
      timestamp: '2024-01-16 10:25:42',
      level: 'WARNING',
      module: 'Inventory',
      message: 'Low stock alert for product iPhone 14 Pro (5 units remaining)',
      ip: 'system'
    },
    {
      id: 3,
      timestamp: '2024-01-16 10:20:33',
      level: 'ERROR',
      module: 'Payment',
      message: 'Payment gateway timeout for transaction TXN-789456',
      ip: '192.168.1.102'
    },
    {
      id: 4,
      timestamp: '2024-01-16 10:15:28',
      level: 'INFO',
      module: 'Backup',
      message: 'Daily database backup completed successfully',
      ip: 'system'
    },
    {
      id: 5,
      timestamp: '2024-01-16 10:10:15',
      level: 'INFO',
      module: 'Sales',
      message: 'New order created: ORD-2024-001234',
      ip: '192.168.1.103'
    }
  ];

  const backupHistory = [
    {
      id: 1,
      date: '2024-01-16',
      time: '02:00:00',
      type: 'Full Backup',
      size: '2.4 GB',
      status: 'completed',
      duration: '12 minutes'
    },
    {
      id: 2,
      date: '2024-01-15',
      time: '02:00:00',
      type: 'Full Backup',
      size: '2.3 GB',
      status: 'completed',
      duration: '11 minutes'
    },
    {
      id: 3,
      date: '2024-01-14',
      time: '02:00:00',
      type: 'Full Backup',
      size: '2.2 GB',
      status: 'completed',
      duration: '10 minutes'
    },
    {
      id: 4,
      date: '2024-01-13',
      time: '02:00:00',
      type: 'Full Backup',
      size: '2.1 GB',
      status: 'failed',
      duration: '5 minutes'
    }
  ];

  const getLogLevelBadge = (level: string) => {
    switch (level) {
      case 'INFO':
        return <Badge className="bg-blue-100 text-blue-800">INFO</Badge>;
      case 'WARNING':
        return <Badge className="bg-yellow-100 text-yellow-800">WARNING</Badge>;
      case 'ERROR':
        return <Badge className="bg-red-100 text-red-800">ERROR</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const getBackupStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      case 'running':
        return <Badge className="bg-blue-100 text-blue-800">Running</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('nav.admin')}</h1>
          <p className="text-gray-600 mt-1">System administration and monitoring</p>
        </div>
        <Button>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh Data
        </Button>
      </div>

      {/* System Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">System Uptime</p>
                <p className="text-2xl font-bold text-gray-900">{systemStats.uptime}</p>
                <div className="flex items-center mt-2 text-sm text-green-600">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  <span>Running</span>
                </div>
              </div>
              <Server className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Users</p>
                <p className="text-2xl font-bold text-gray-900">
                  {systemStats.activeUsers}/{systemStats.totalUsers}
                </p>
                <div className="flex items-center mt-2 text-sm text-blue-600">
                  <Users className="h-4 w-4 mr-1" />
                  <span>Online</span>
                </div>
              </div>
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Database Size</p>
                <p className="text-2xl font-bold text-gray-900">{systemStats.databaseSize}</p>
                <div className="flex items-center mt-2 text-sm text-purple-600">
                  <Database className="h-4 w-4 mr-1" />
                  <span>Healthy</span>
                </div>
              </div>
              <Database className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Network</p>
                <p className="text-2xl font-bold text-gray-900">{systemStats.networkStatus}</p>
                <div className="flex items-center mt-2 text-sm text-green-600">
                  <Wifi className="h-4 w-4 mr-1" />
                  <span>Stable</span>
                </div>
              </div>
              <Wifi className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Resource Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="h-5 w-5" />
              CPU Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Current Usage</span>
                <span>{systemStats.cpuUsage}%</span>
              </div>
              <Progress value={systemStats.cpuUsage} className="h-2" />
              <p className="text-xs text-gray-500">Normal range: 0-80%</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Memory Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>RAM Usage</span>
                <span>{systemStats.memoryUsage}%</span>
              </div>
              <Progress value={systemStats.memoryUsage} className="h-2" />
              <p className="text-xs text-gray-500">8 GB total memory</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HardDrive className="h-5 w-5" />
              Disk Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Storage Usage</span>
                <span>{systemStats.diskUsage}%</span>
              </div>
              <Progress value={systemStats.diskUsage} className="h-2" />
              <p className="text-xs text-gray-500">500 GB total storage</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Logs and Backups */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Logs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              System Logs
            </CardTitle>
            <CardDescription>Recent system activities and events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemLogs.map((log) => (
                <div key={log.id} className="border-l-2 border-gray-200 pl-4 pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    {getLogLevelBadge(log.level)}
                    <span className="text-sm text-gray-500">{log.timestamp}</span>
                  </div>
                  <p className="text-sm font-medium">{log.module}</p>
                  <p className="text-sm text-gray-600">{log.message}</p>
                  <p className="text-xs text-gray-400 mt-1">IP: {log.ip}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-4">
              <Download className="h-4 w-4 mr-2" />
              Export Full Logs
            </Button>
          </CardContent>
        </Card>

        {/* Backup History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Backup History
            </CardTitle>
            <CardDescription>Database backup status and history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {backupHistory.map((backup) => (
                    <TableRow key={backup.id}>
                      <TableCell className="text-sm">
                        {backup.date}
                        <br />
                        <span className="text-xs text-gray-500">{backup.time}</span>
                      </TableCell>
                      <TableCell className="text-sm">{backup.type}</TableCell>
                      <TableCell className="text-sm">{backup.size}</TableCell>
                      <TableCell>{getBackupStatusBadge(backup.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="flex gap-2 mt-4">
              <Button size="sm">
                Create Backup
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;